// src/simulation/chaos.js
import { beliTiket, sisa_tiket } from '../database/ticketStore.js';

const jalankanSimulasiBarbar = async () => {
    console.log("=== ⚔️ MEMULAI SIMULASI CHAOS (TANPA PENGAMAN) ⚔️ ===");
    console.log(`Stok Tiket Awal: ${sisa_tiket}`);

    const jumlahRequest = 1000; // Melepaskan 1.000 serangan serentak!
    const daftarRequest = [];

    // Kita kumpulkan semua request tanpa menunggunya selesai (tanpa await di dalam loop)
    for (let i = 1; i <= jumlahRequest; i++) {
        daftarRequest.push(beliTiket(`User-${i}`));
    }

    // Eksekusi semua request secara asinkron dan serentak!
    await Promise.all(daftarRequest);

    console.log("=== 🏁 SIMULASI SELESAI 🏁 ===");
    console.log(`😱 Sisa Tiket Akhir (Harusnya 0): ${sisa_tiket}`);
};

jalankanSimulasiBarbar();