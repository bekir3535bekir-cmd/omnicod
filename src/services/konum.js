// ════════════════════════════════════════════════
// STÜDYO KONUMU — Altın Saat ve hava durumu için
// Sabit bir şehir varsayılmaz: kullanıcı "Konumumu kullan" der (cihazın konumu,
// yalnızca bu cihazda saklanır, sunucuya gönderilmez) ya da şehir/ilçe arar.
// ════════════════════════════════════════════════

const KEY = "studyom_konum";

// { name, lat, lon } | null
export const getKonum = () => {
  try {
    const k = JSON.parse(localStorage.getItem(KEY) || "null");
    return k && Number.isFinite(k.lat) && Number.isFinite(k.lon) ? k : null;
  } catch (e) { return null; }
};

export const setKonum = (k) => {
  try {
    if (k) localStorage.setItem(KEY, JSON.stringify({ name: k.name, lat: Number(k.lat), lon: Number(k.lon) }));
    else localStorage.removeItem(KEY);
  } catch (e) {}
  try { window.dispatchEvent(new Event("studyom-konum")); } catch (e) {}
};

// Koordinattan yer adı (il / ilçe) — başarısız olursa "Konumum"
const yerAdi = async (lat, lon) => {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=10&accept-language=tr`);
    const d = await r.json();
    const a = d?.address || {};
    const ilce = a.town || a.city_district || a.county || a.suburb || "";
    const il = a.province || a.state || a.city || "";
    return [ilce, il].filter(Boolean).filter((v, i, arr) => arr.indexOf(v) === i).join(", ") || "Konumum";
  } catch (e) { return "Konumum"; }
};

// Cihazın konumunu al. Dönen: { ok, konum } | { ok:false, message }
export const cihazKonumu = () => new Promise((resolve) => {
  if (!navigator.geolocation) return resolve({ ok: false, message: "Bu cihaz konum paylaşımını desteklemiyor. Şehir arayarak seçebilirsiniz." });
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = +pos.coords.latitude.toFixed(4), lon = +pos.coords.longitude.toFixed(4);
      const konum = { name: await yerAdi(lat, lon), lat, lon };
      setKonum(konum);
      resolve({ ok: true, konum });
    },
    (err) => resolve({ ok: false, message: err && err.code === 1
      ? "Konum izni verilmedi. Ayarlardan izin verebilir ya da şehir arayarak seçebilirsiniz."
      : "Konum alınamadı. Şehir arayarak seçebilirsiniz." }),
    { enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 }
  );
});

// Şehir / ilçe arama (Türkiye). Dönen: [{ name, lat, lon }]
export const konumAra = async (q) => {
  const s = (q || "").trim();
  if (s.length < 2) return [];
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(s)}&countrycodes=tr&format=json&limit=6&addressdetails=1&accept-language=tr`);
    const d = await r.json();
    return (d || []).map(x => {
      const a = x.address || {};
      const ilce = a.town || a.city_district || a.county || a.suburb || a.village || "";
      const il = a.province || a.state || a.city || "";
      const name = [x.name, ilce, il].filter(Boolean).filter((v, i, arr) => arr.indexOf(v) === i).slice(0, 3).join(", ");
      return { name: name || x.display_name, lat: +(+x.lat).toFixed(4), lon: +(+x.lon).toFixed(4) };
    }).filter((k, i, arr) => arr.findIndex(y => y.name === k.name) === i); // il ve merkez aynı adla iki kez gelmesin
  } catch (e) { return []; }
};
