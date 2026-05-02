// src/database/ticketStore.js

// Variabel global yang akan diserang (Critical Section)
export let sisa_tiket = 100;

export const beliTiket = async (pembeli) => {
    // 1. Baca data saat ini (READ)
    const tiketSaatIni = sisa_tiket;

    // ⏳ JENDELA MAUT: Simulasi delay I/O (misal: query ke database asli)
    // Di sinilah Race Condition terjadi karena Node.js akan berpindah
    // mengerjakan request lain saat menunggu delay ini selesai.
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 50));

    // 2. Tulis data baru (WRITE)
    if (tiketSaatIni > 0) {
        sisa_tiket = tiketSaatIni - 1;
        console.log(`[✅ SUCCESS] Tiket terjual ke: ${pembeli}. Sisa: ${sisa_tiket}`);
        return true;
    } else {
        console.log(`[❌ FAILED] Maaf ${pembeli}, tiket habis! Sisa: ${sisa_tiket}`);
        return false;
    }
};