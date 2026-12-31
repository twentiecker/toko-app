# Tentang proyek

Toko online barang fisik dan digital dengan Midtrans Snap (Sandbox).
Ketentuan fitur ada di docs/PRD.md. Ikuti dokumen itu.

# Stack dan versi (jangan diubah)

- Node.js 22, ES module, JavaScript.
- Frontend: Vue 3.5.48 (<script setup>), Vite 8.4.6,
  @vitejs/plugin-vue 6.1.2, vue-router 5.7.7,
  Tailwind CSS 4.3.5 lewat @tailwindcss/vite (tanpa tailwind.config.js).
- Backend: Express 5.3.0, mysql2 3.27.0, bcryptjs 3.0.3,
  express-session 1.19.0, express-mysql-session 3.0.3,
  express-rate-limit 8.7.6.
- Env dibaca dengan fitur bawaan Node, tanpa paket dotenv.
- Database: MariaDB 10.11, InnoDB, utf8mb4.
- Deploy: cPanel. Startup file: server.js di root.

# Arsitektur: vertical slice

- Backend: server/modules/<nama>/, kode bersama di server/shared/.
- Frontend: src/modules/<nama>/, kode bersama di src/shared/.
- Modul tidak boleh import dari modul lain.
- Perubahan database: file SQL baru di database/migrations/,
  jangan edit file lama.

# Keamanan

- Query selalu pakai parameter (?), jangan gabung string.
- Harga, ongkir, dan total dihitung di server.
- Cek pemilik pesanan dan role admin di server.
- Password di-hash. Sesi login pakai cookie httpOnly.
- Status lunas hanya dari webhook yang signature-nya sudah diverifikasi.
- Rahasia hanya di .env. Jangan baca, tampilkan, atau commit .env.
  Nama variabel ditulis di .env.example tanpa nilai.

# Aturan kerja

- Sebelum menulis kode: jelaskan rencana dan daftar file, lalu tunggu
  persetujuan.
- Sesudah menulis kode: jalankan pengecekan yang tersedia (misalnya
  npm run build), laporkan hasil dan file yang berubah.

# Larangan

- Jangan membuat fitur di luar permintaan dan PRD.
- Jangan mengarang. Kalau tidak yakin, tanya.
- Saran penting disampaikan dulu, jangan dikerjakan tanpa persetujuan.
- Jangan menambah paket atau mengubah server/shared/, src/shared/,
  package.json, atau modul lain tanpa izin.
