/**
 * js/config.js — Konfigurasi frontend untuk hosting GitHub Pages.
 * Di Google Apps Script berkas ini tidak dipakai (GAS memakai google.script.run).
 */
window.KKG_CONFIG = {
  // URL web app Apps Script, berakhiran /exec. Wajib diisi untuk GitHub Pages.
  // Contoh: 'https://script.google.com/macros/s/AKfycb.../exec'
  API_URL: 'https://script.google.com/macros/s/AKfycbw741BcxQO7MwqLjVayLPygNsUgW-33HQJbMq4duxaXpjmrH-mx9pmiUfk5Vg5b39Awug/exec',

  // Kunci cache di perangkat pengunjung. Ganti angkanya (v2, v3, ...) untuk
  // memaksa semua pengunjung memuat ulang data setelah struktur data berubah.
  CACHE_NAME: 'kkg_data_v1'
};
