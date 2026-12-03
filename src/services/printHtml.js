// ════════════════════════════════════════════════
// BELGE YAZDIR / PAYLAŞ — fatura, sözleşme, rapor gibi HTML belgeler
// Telefon uygulamasında yeni pencere (window.open) açılamaz; belge geçici dosyaya yazılıp
// paylaşım menüsüyle açılır (Yazdır, PDF olarak kaydet, WhatsApp, e-posta…).
// Tarayıcıda yazdırma penceresi açılır; açılır pencere engellenirse sayfa içinde yazdırılır.
// ════════════════════════════════════════════════
import { Capacitor } from "@capacitor/core";

const safeName = (s) => (s || "Belge").replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_|_$/g, "") || "Belge";

const printInFrame = (html) => {
  const fr = document.createElement("iframe");
  fr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(fr);
  const doc = fr.contentWindow.document;
  doc.open(); doc.write(html); doc.close();
  setTimeout(() => {
    try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch { /* yazdırma desteklenmiyor */ }
    setTimeout(() => fr.remove(), 60000);
  }, 600);
};

export const printHtml = async (html, title = "Belge") => {
  if (Capacitor.isNativePlatform()) {
    const { Filesystem, Directory, Encoding } = await import("@capacitor/filesystem");
    const { Share } = await import("@capacitor/share");
    const fileName = `${safeName(title)}.html`;
    const { uri } = await Filesystem.writeFile({ path: fileName, data: html, directory: Directory.Cache, encoding: Encoding.UTF8 });
    await Share.share({ title, url: uri, dialogTitle: title });
    return;
  }
  const win = window.open("", "_blank");
  if (!win) { printInFrame(html); return; }
  win.document.write(html);
  win.document.close();
  setTimeout(() => win.print(), 600);
};
