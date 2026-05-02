
# 🎟️ Baji Tiket Konser: Resolusi Race Condition via RabbitMQ

![Node.js](https://img.shields.io/badge/Node.js-ES%20Modules-339933?logo=node.js&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-Message%20Broker-FF6600?logo=rabbitmq&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Container-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

## 📖 Deskripsi Proyek
**Baji Tiket Konser** adalah proyek simulasi arsitektur *backend* berskala *High Concurrency* yang dikembangkan oleh **Bagus Aji Fernando (Baji)**. Proyek ini bertujuan untuk mendemonstrasikan malapetaka **Race Condition** pada sistem *e-commerce* saat ribuan pengguna berebut tiket secara bersamaan, serta memberikan solusi konkret pengamanan integritas data tingkat industri menggunakan **RabbitMQ**.

Sistem ini menerapkan pola komunikasi *Message Passing* (komunikasi tidak langsung) di mana RabbitMQ difungsikan sebagai *Binary Semaphore* untuk memastikan tiket diproses secara antre dan ketat, mencegah bencana stok minus (*Overbooked*).

---

## 📑 Daftar Isi
1. [Instalasi dan Penggunaan](#-instalasi-dan-penggunaan)
2. [Fitur](#-fitur)
3. [Dokumentasi dan Kontribusi](#-dokumentasi-dan-kontribusi)
4. [Lisensi](#-lisensi)

---

## 🚀 Instalasi dan Penggunaan

### Prasyarat (*Prerequisites*)
Sebelum memulai, pastikan *environment* berikut telah terinstal di sistem Anda:
* **Node.js** (v18 atau lebih baru, mendukung ES Modules)
* **Docker** & **Docker Compose** (Untuk menjalankan *server* RabbitMQ)
* **Git**

### Cara Instalasi
1. **Kloning Repositori:**
```bash
   git clone https://github.com/bajiff/baji-tiket-konser.git

   cd tiket-konser-rabbitmq
```

 
2. **Instalasi Dependensi Node.js:**
```bash
    npm install
```


3. **Menyalakan Server RabbitMQ (via Docker):** Pastikan Docker Anda menyala, lalu jalankan perintah ini untuk memanggil _container_ RabbitMQ:

```bash
    docker compose up -d
```

![[Screenshot_20260502_191558.png]]

_(Dashboard RabbitMQ dapat diakses melalui browser di `http://localhost:15672` dengan user: `baji` dan password: `password123`)_


### Cara Penggunaan

Proyek ini memiliki dua skenario pengujian utama:

**Skenario 1: Simulasi Barbar (Memicu Race Condition)** Untuk melihat bagaimana sistem hancur dan tiket mengalami _Overbooked_ jika tidak ada mekanisme pengaman (_Locking_):

```bash
node src/simulation/chaos.js
```

**Skenario 2: Simulasi Aman (Pencegahan dengan RabbitMQ)** Untuk melihat sistem yang telah dikunci menggunakan _Binary Semaphore_:

1. Buka **Terminal 1** dan jalankan Penjaga Gerbang (_Worker/Consumer_):
```bash
node src/rabbitmq/consumer.js
```

Buka **Terminal 2** dan lepaskan 1.000 pesanan serentak (_Producer_):
```bash
node src/rabbitmq/producer.js
```

---
## ✨ Fitur

- **Simulasi Race Condition (Chaos Mode):** Skrip untuk memodelkan kegagalan sistem saat 1.000 _request_ menyerang memori secara paralel.
    
- **Message Broker Integration:** Implementasi antrean pemesanan skala industri menggunakan RabbitMQ.
    
- **Binary Semaphore Implementation:** Penggunaan `prefetch_count = 1` untuk memaksa eksekusi tugas berjalan sekuensial (satu per satu) demi konsistensi data.
    
- **Arsitektur Clean Code:** Menggunakan standar _ES Modules_ modern (`import`/`export`), _Arrow Functions_, dan pemisahan struktur folder yang modular (_config_, _simulation_, _rabbitmq_, _database_).
    
- **Docker Ready:** Konfigurasi _containerized_ RabbitMQ siap pakai tanpa perlu instalasi rumit di OS lokal.
    

---

## 🛠️ Dokumentasi dan Kontribusi

### Panduan Pengembang (_Developer Guide_)

Proyek ini menerapkan konsep _Inter Process Communication_ (IPC) tingkat lanjut.

- `src/database/ticketStore.js` menyimpan variabel global `sisa_tiket` yang bertindak sebagai **Critical Section**.
    
- Alih-alih menggunakan algoritma _Locking_ tradisional seperti _Disabling Interrupts_ atau Mutex lokal, sistem memanfaatkan RabbitMQ sebagai _Mailbox_ untuk pola pertukaran pesan secara asinkron (_Indirect Communication_).
    

### Cara Berkonsribusi

Bagi rekan-rekan _engineer_ yang ingin meningkatkan arsitektur ini (misalnya menambahkan integrasi _database_ sungguhan seperti PostgreSQL/SQLite, atau Redis sebagai _Distributed Lock_):

1. Lakukan _Fork_ pada repositori ini.
    
2. Buat _branch_ fitur Anda (`git checkout -b fitur-keren-anda`).
    
3. Lakukan _Commit_ perubahan Anda (`git commit -m 'Menambahkan fitur keren'`).
    
4. Lakukan _Push_ ke _branch_ tersebut (`git push origin fitur-keren-anda`).
    
5. Buka sebuah _Pull Request_ baru.
    

---

## 📄 Lisensi

Proyek ini didistribusikan di bawah lisensi **MIT**. Anda bebas untuk menggunakan, menyalin, memodifikasi, dan mendistribusikan ulang kode ini.