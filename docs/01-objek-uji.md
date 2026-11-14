# 01 — Objek Uji & Batasan

## 1.1 Situs yang diuji
| Atribut | Keterangan |
|---|---|
| URL | https://www.saintpjkt.com |
| Pemilik | **SAINTP JAKARTA**, brand pakaian lokal Jakarta (perusahaan/usaha) |
| Jenis | Toko online (e-commerce): katalog, pencarian, filter, keranjang, checkout, akun pelanggan |
| Platform | Storefront SaaS **Plugo** (`api.plugo.world`, cookie `plugo:10268:*`), front-end **Nuxt** (header `x-powered-by: Nuxt`), CDN Amazon CloudFront |
| Tanggal uji | 14 November 2026, 12:05–12:20 WIB |

## 1.2 Kesesuaian dengan syarat tugas
| Syarat | Bukti |
|---|---|
| Web hasil RPL / portal | Aplikasi web e-commerce lengkap (Nuxt SSR + REST API). |
| Skala bisnis medium ke bawah | Usaha fesyen tunggal dengan sekitar 20+ produk (12 tampil per halaman + "Lihat Selengkapnya"), satu gudang di Jakarta Selatan, pengiriman Senin–Sabtu 09.00–15.00 WIB. Ini profil UMKM/usaha kecil–menengah. |
| Skala pengunjung medium ke bawah | Toko brand tunggal, bukan marketplace. Sebagian besar produk berstatus "STOK HABIS", dan stok per ukuran tinggal 1 ("Hanya tersisa 1 stock"), yang menandakan volume penjualan kecil. |
| Dibuat perusahaan/komunitas | Dibuat dan dioperasikan oleh perusahaan pemilik brand (SAINTP) di atas platform perusahaan Plugo. |

## 1.3 Etika & batasan pengujian (PENTING)
Situs ini **sistem produksi milik pihak lain**, dan tidak ada izin tertulis dari pemilik. Karena itu pengujian dibatasi pada hal yang **juga dilakukan pengunjung biasa**:

| Dilakukan ✅ | Tidak dilakukan ❌ (butuh izin tertulis pemilik) |
|---|---|
| Menjelajah halaman, mencari, memfilter | Membuat pesanan / menekan "Order Sekarang" |
| Menambah/mengubah/menghapus isi keranjang (lalu dikosongkan kembali) | Login, registrasi, reset password |
| Mengisi form checkout **tanpa mengirim** | Probe API pihak ketiga (`api.plugo.world`) dengan parameter tidak wajar |
| Membaca header HTTP, cookie, console, dan kode JS publik | Uji beban/stres, pemindaian kerentanan otomatis, injeksi ke server |
| ±60 request GET dengan jeda 0,8–1 detik | Brute force, fuzzing |

Dua aksi diblokir oleh pengaman otomatis asisten saat pengujian berjalan: (1) klik "Order Sekarang" dengan data tidak lengkap, dan (2) request langsung ke API Plugo dengan nilai batas (min>max, negatif, non-numerik). Keduanya dicatat sebagai **tidak dieksekusi** (TC-BB-15 dan TC-GB-08) dan bisa dijalankan bila ada izin pemilik.

**White-box:** kode server SAINTP/Plugo tertutup (SaaS), jadi white-box penuh tidak mungkin. Yang dilakukan adalah **white-box terbatas pada kode sisi klien** yang memang dikirim ke setiap pengunjung (bundel JavaScript Nuxt ±1,8 MB, 100 file). Dari kode itu, logika dan string ditelusuri untuk menemukan akar masalah.

## 1.4 Fitur dalam ruang lingkup
| ID | Fitur | Risiko |
|---|---|---|
| F01 | Beranda & pop-up deteksi negara/mata uang | Sedang |
| F02 | Katalog, pencarian, filter (kategori, harga, ketersediaan, ukuran), urutan | Tinggi (fitur utama pengunjung) |
| F03 | Detail produk & pilihan ukuran/stok | Tinggi |
| F04 | Keranjang (jumlah, stok, total) | Tinggi (uang) |
| F05 | Form checkout (validasi input, tanpa kirim) | Tinggi |
| F06 | Halaman akun/pesanan (tanpa login) | Rendah |
| F07 | Keamanan header, privasi/cookie, SEO, aksesibilitas, performa | Sedang |
