// src/rabbitmq/producer.js
import { connectRabbitMQ } from '../config/rabbitmq.js';

const QUEUE_NAME = 'antrean_tiket';

const kirimPesananKeAntrean = async (jumlahRequest) => {
    const { connection, channel } = await connectRabbitMQ();
    
    // Memastikan antrean (mailbox) tersedia
    await channel.assertQueue(QUEUE_NAME, { durable: true });

    console.log(`=== 🛡️ MEMULAI PERTAHANAN: Mengirim ${jumlahRequest} pesanan ke RabbitMQ ===`);

    for (let i = 1; i <= jumlahRequest; i++) {
        const pesan = JSON.stringify({ pembeli: `User-${i}` });
        // Memasukkan pesan ke dalam antrean
        channel.sendToQueue(QUEUE_NAME, Buffer.from(pesan), { persistent: true });
    }

    console.log("✅ Semua 1.000 pesanan berhasil dievakuasi ke antrean aman!");
    
    // Tutup koneksi dengan rapi (Clean Code)
    setTimeout(() => {
        connection.close();
        process.exit(0);
    }, 500);
};

// Eksekusi fungsi
kirimPesananKeAntrean(1000);