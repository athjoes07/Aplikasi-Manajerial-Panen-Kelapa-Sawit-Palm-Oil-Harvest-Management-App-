import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "app_name": "SawitPro",
      "dashboard": "Dashboard",
      "harvest": "Harvest",
      "inventory": "Inventory",
      "costs": "Costs",
      "tasks": "Tasks",
      "weather": "Weather",
      "chat": "Chat",
      "reports": "Reports",
      "settings": "Settings",
      "logout": "Logout",
      "login": "Login",
      "welcome": "Welcome back",
      "record_harvest": "Record Harvest",
      "palm_type": "Palm Type",
      "bunches": "Bunches (FFB)",
      "weight": "Weight (Kg)",
      "location": "Location",
      "save": "Save",
      "cancel": "Cancel",
      "date": "Date",
      "loading": "Loading...",
      "no_data": "No data available",
      "low_stock_alert": "Low Stock Alert!",
      "fertilizer": "Fertilizer",
      "pesticide": "Pesticide",
      "weekly_yield": "Weekly Yield",
      "operational_costs": "Operational Costs",
      "productivity": "Productivity",
      "offline_msg": "You are currently offline. Changes will sync when back online.",
      "online_msg": "Back online. Syncing data...",
      "add_item": "Add Item",
      "quantity": "Quantity",
      "unit": "Unit",
      "status": "Status",
      "assigned_to": "Assigned To"
    }
  },
  id: {
    translation: {
      "app_name": "SawitPro",
      "dashboard": "Dasbor",
      "harvest": "Panen",
      "inventory": "Inventaris",
      "costs": "Biaya",
      "tasks": "Tugas",
      "weather": "Cuaca",
      "chat": "Obrolan",
      "reports": "Laporan",
      "settings": "Pengaturan",
      "logout": "Keluar",
      "login": "Masuk",
      "welcome": "Selamat datang kembali",
      "record_harvest": "Catat Panen",
      "palm_type": "Jenis Kelapa Sawit",
      "bunches": "Tandan (TBS)",
      "weight": "Berat (Kg)",
      "location": "Lokasi",
      "save": "Simpan",
      "cancel": "Batal",
      "date": "Tanggal",
      "loading": "Memuat...",
      "no_data": "Data tidak tersedia",
      "low_stock_alert": "Peringatan Stok Rendah!",
      "fertilizer": "Pupuk",
      "pesticide": "Pestisida",
      "weekly_yield": "Hasil Mingguan",
      "operational_costs": "Biaya Operasional",
      "productivity": "Produktivitas",
      "offline_msg": "Anda sedang offline. Perubahan akan disinkronkan saat online.",
      "online_msg": "Kembali online. Menyinkronkan data...",
      "add_item": "Tambah Barang",
      "quantity": "Jumlah",
      "unit": "Satuan",
      "status": "Status",
      "assigned_to": "Ditugaskan Ke"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
