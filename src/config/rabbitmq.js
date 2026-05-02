// src/config/rabbitmq.js
import amqp from 'amqplib';

export const connectRabbitMQ = async () => {
    try {
        // Terhubung ke Docker menggunakan kredensial dari docker-compose.yml
        const connection = await amqp.connect('amqp://baji:password123@localhost:5672');
        const channel = await connection.createChannel();
        return { connection, channel };
    } catch (error) {
        console.error("❌ Koneksi RabbitMQ Gagal. Pastikan Docker sudah menyala!", error);
        throw error;
    }
};