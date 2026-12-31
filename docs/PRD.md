# PRD Toko Online

## Tujuan

Menjual barang fisik dan digital dengan pembayaran otomatis.

## Pengguna

- Customer: belanja dan melihat status pesanannya.
- Admin: memproses pesanan lunas. Akun dibuat lewat script seed,
  tidak bisa dibuat dari halaman daftar.

## Fitur versi 1

1. Daftar, masuk, keluar.
2. Daftar barang (fisik dan digital), bisa dilihat tanpa login.
3. Keranjang disimpan di database, boleh campur fisik dan digital.
   Wajib login; kalau belum, diarahkan ke masuk/daftar.
4. Checkout, wajib login. Alamat wajib jika ada barang fisik.
5. Bayar lewat popup Midtrans Snap.
6. Riwayat dan detail pesanan: status, log waktu, alamat, resi, link download.
7. Halaman admin:
   - Kelola barang: tambah, ubah, aktif/nonaktifkan.
   - Pesanan: daftar, proses, input resi (fisik) dan link per barang digital.

## Status pesanan

Dibuat → Pembayaran berhasil → Disiapkan → Dikirim
Dibuat → Kedaluwarsa / Gagal
Batas bayar 24 jam.

## Aturan penting

- Harga, ongkir, dan total dihitung di server.
- Ongkir tarif tetap Rp15.000 jika ada barang fisik.
- Status lunas hanya dari webhook yang sudah diverifikasi.
- Nama dan harga barang disalin ke pesanan saat checkout.
- Customer hanya bisa melihat pesanannya sendiri.
- Halaman dan API admin dicek role-nya di server.
- Link download hanya tampil untuk pesanan yang sudah lunas.
- Password admin tidak boleh ditulis di kode atau masuk Git.

## Belum dibuat

Stok, ongkir otomatis, tracking, voucher, upload file (gambar barang
pakai URL), lupa password.

## Kriteria selesai

- [ ] Customer bisa belanja sampai bayar di Sandbox.
- [ ] Status berubah otomatis tanpa campur tangan admin.
- [ ] Admin input resi/link, customer bisa melihatnya.
- [ ] Customer lain tidak bisa membuka pesanan itu.
