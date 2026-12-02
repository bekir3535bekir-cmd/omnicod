export const INIT = {
  clients:        [],
  deletedClients: [],
  appointments: [],
  packages: [
    // ÖRNEK paketler: yeni stüdyo kendi paketini ekleyene kadar gösterilir (sunucuya kaydedilmez)
    { id:"ornek-1", sample:true, name:"Bronz Paket", price:10000, color:"#C4893A",
      includes:["1 Fotoğrafçı","Tören ve salon çekimi","Dijital teslim (tüm fotoğraflar)"],
      note:"Örnek paket — kendi içerik ve fiyatınızla düzenleyin." },
    { id:"ornek-2", sample:true, name:"Silver Paket", price:20000, color:"#8A9BB0",
      includes:["Bronz paketteki her şey","Dış çekim","Fotoğraf albümü"],
      note:"Örnek paket — kendi içerik ve fiyatınızla düzenleyin." },
    { id:"ornek-3", sample:true, name:"Gold Paket", price:30000, color:"#B8953F",
      includes:["Silver paketteki her şey","Klip / video","İkinci fotoğrafçı"],
      note:"Örnek paket — kendi içerik ve fiyatınızla düzenleyin." },
  ],
  incomes:   [],
  expenses:  [],
  reminders: [],
  contracts: [],
  messages:  [],
  team:      [
    { id: "team-1", name: "Ayşe Yılmaz", role: "Fotoğrafçı / Asistan", phone: "0532 100 20 30", color: "#3A7EC4", salary: 0, totalEarned: 0, totalPaid: 0 }
  ],
  shifts:    [],
  gallery:   [],
  quotes:    [],
  locations:  [],
  notes:      [],
  notifications: [],
};

// ════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════
