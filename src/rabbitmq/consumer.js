// src/rabbitmq/consumer.js
import { connectRabbitMQ } from '../config/rabbitmq.js';
import { beliTiket, sisa_tiket } from '../database/ticketStore.js';

const QUEUE_NAME = 'antrean_tiket';
let sudahDiumumkan = false; // 👈 Saklar penanda

const jalankanWorker = async () => {
    const { channel } = await connectRabbitMQ();
    await channel.assertQueue(QUEUE_NAME, { durable: true });

    channel.prefetch(1); 
    console.log("=== 👷 WORKER SIAP: Menjaga konsistensi data dari serangan... ===");

    channel.consume(QUEUE_NAME, async (msg) => {
        if (msg !== null) {
            const data = JSON.parse(msg.content.toString());
            
            await beliTiket(data.pembeli);
            channel.ack(msg);

            // 👈 Modifikasi logika pengecekan di sini
            if (sisa_tiket === 0 && !sudahDiumumkan) {
                console.log("\n=== 🏁 TIKET HABIS: Sistem Aman dari Overbooked! 🏁 ===");
                console.log("🛡️ Race Condition berhasil dicegah 100%!");
                sudahDiumumkan = true; // Matikan saklar agar tidak nge-print terus
            }
        }
    }, { noAck: false });
};

jalankanWorker();