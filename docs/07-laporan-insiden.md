# 07 — Laporan Insiden

Severity: **Sedang** = berdampak ke transaksi/keamanan/privasi · **Rendah** = kualitas/UX/SEO · **Info** = catatan.

| ID | Judul | Severity | Karakteristik ISO/IEC 25010:2023 | Ditemukan oleh |
|---|---|---|---|---|
| INC-01 | Jumlah di keranjang bisa melebihi stok tanpa pesan; total jadi Rp 0 | Sedang | Functional correctness; Interaction capability (user error protection) | MT-BB-08 |
| INC-02 | Produk di harga batas muncul di dua rentang filter | Rendah | Functional correctness | MT-BB-03, MT-GB-02, MT-WB-01 |
| INC-03 | HSTS hanya 1 hari (`max-age=86400`) | Rendah | Security — integrity | AT-13 |
| INC-04 | Tidak ada perlindungan clickjacking | Sedang | Security — integrity | AT-14 |
| INC-05 | Header `X-Powered-By: Nuxt` membocorkan teknologi | Info | Security — confidentiality | AT-17 |
| INC-06 | Teks "Diskontersedia" kurang spasi | Rendah | Interaction capability | MT-BB-07 |
| INC-07 | Beranda tanpa `<h1>`; 4 dari 11 gambar tanpa `alt` | Rendah | Interaction capability (accessibility), SEO | AT-20, AT-21 |
| INC-08 | Pelacak & cookie iklan/analitik aktif tanpa persetujuan pengguna | Sedang | Security — confidentiality (privasi) | MT-GB-01 |
| INC-09 | Kategori fiktif mengembalikan HTTP 200 (soft-404) | Rendah | Functional correctness, SEO | AT-10 |
| INC-10 | Bahasa & mata uang tidak konsisten ("Notify Me", "stock", USD ↔ Rp) | Rendah | Interaction capability | MT-BB-02, MT-BB-05b, MT-WB-02/03 |
| INC-11 | Elemen interaktif tidak aksesibel (ukuran berupa div, tombol −/+ & input checkout tanpa nama) | Sedang | Interaction capability (accessibility / inclusivity) | MT-GB-04, MT-WB-04 |
| INC-12 | Field No. HP menerima huruf; e-mail `type="text"`; tanpa `autocomplete` | Rendah | Functional correctness; Interaction capability | MT-BB-14/14b |
| INC-13 | Console: "Hydration completed but contains mismatches" | Rendah | Reliability (faultlessness); Maintainability | MT-GB-03 |

---

### INC-01 — Jumlah melebihi stok
- **Langkah:** (1) Black Suede Jacket, ukuran S (stok 1) → Tambah Ke Keranjang. (2) Di `/cart` klik "+".
- **Diharapkan:** "+" nonaktif pada jumlah = stok, atau muncul pesan "Stok tidak mencukupi".
- **Aktual:** jumlah 2, item berubah abu-abu, "Total Harga (0) Rp 0", Checkout nonaktif, dan keterangan "Hanya tersisa 1 stock." malah hilang. Tidak ada pesan apa pun.
- **Catatan positif:** integritas terjaga (checkout terkunci), jadi pesanan berlebih tidak terjadi.
- **Saran:** batasi "+" sampai jumlah stok dan tampilkan pesan penyebab.
- **Bukti:** `evidence/screenshots/INC-01_jumlah-melebihi-stok-total-Rp0.jpg`

### INC-02 — Batas filter harga tumpang-tindih
- **Data:** Harrington Jacket (Black) = $32.90 = Rp 600.000.
- **Aktual:** muncul pada "$28.52 – $32.90" **dan** "$32.90 +". Request API: `minPrice=520000&maxPrice=600000` dan `minPrice=600000&maxPrice=680000`.
- **Akar masalah:** titik batas dipakai bersama oleh dua rentang, sementara API inklusif di kedua ujung.
- **Saran:** pakai rentang setengah terbuka (`min ≤ x < max`), atau jadikan batas bawah rentang berikutnya `max + 1`.
- **Bukti:** `INC-02a_…jpg`, `INC-02b_…jpg`

### INC-03 — HSTS terlalu pendek
`strict-transport-security: max-age=86400`. Rekomendasi umum minimal 1 tahun (`31536000`) plus `includeSubDomains`, agar pengunjung tidak rentan *SSL-stripping* setelah 24 jam tidak berkunjung.

### INC-04 — Clickjacking
CSP hanya berisi `object-src 'none'; base-uri 'self'`, tanpa `X-Frame-Options` maupun `frame-ancestors`, sehingga halaman toko (termasuk checkout) bisa di-*embed* situs lain. Saran: tambahkan `Content-Security-Policy: frame-ancestors 'self'`. *(Diuji pasif lewat header; tidak dibuat halaman serangan.)*

### INC-05 — X-Powered-By
Header `x-powered-by: Nuxt` (juga `server: istio-envoy`, `x-service: storefront`) memudahkan pemetaan teknologi. Dampak kecil; sebaiknya dihapus.

### INC-06 — Teks kupon
Teks tampil "Kamu memiliki 1 Diskontersedia". Penyebab dugaan: dua elemen teks ("1 Diskon" dan "tersedia") disusun tanpa spasi. HTML mentah tidak mengandung kata gabungan itu, jadi cacat hanya terlihat setelah dirender.

### INC-07 — SEO & aksesibilitas dasar
Beranda tidak punya `<h1>`, dan 4 dari 11 `<img>` tanpa `alt`. Ini menyulitkan pembaca layar (WCAG 1.1.1) dan mesin pencari.

### INC-08 — Pelacak tanpa persetujuan
Pada kunjungan pertama, tanpa banner atau pilihan apa pun, sudah dimuat Google Tag Manager/Analytics, Facebook Pixel, DoubleClick, dan **Microsoft Clarity** (perekam sesi). Cookie `_ga`, `_gcl_au`, `_fbp`, `_clck`, dan `_clsk` langsung terpasang. Situs juga melayani pembeli internasional, termasuk wilayah yang mewajibkan persetujuan cookie. Saran: banner persetujuan dengan opsi tolak, pelacak dimuat setelah setuju, dan kebijakan privasi yang mudah diakses. Untuk konteks UU No. 27/2022 tentang Pelindungan Data Pribadi, kesesuaiannya perlu dikaji oleh ahli hukum. Laporan ini tidak menyimpulkan pelanggaran.

### INC-09 — Soft-404
`/categories/999999999/tidak-ada` → HTTP **200** dengan teks "Produk tidak ditemukan" yang dirender JavaScript. (Produk fiktif sudah benar mengembalikan 404.) Saran: kembalikan status 404 agar tidak diindeks mesin pencari.

### INC-10 — Inkonsistensi bahasa & mata uang
- Tombol stok habis "Notify Me". Kode klien memakai fallback `notifyMeCustomText || 'Notify Me'`, sehingga teks kustom toko belum diisi.
- String terjemahan "Hanya tersisa {{value}} stock." (seharusnya "stok"); toast "Silakan pilih size".
- Katalog & detail produk memakai **USD** (berdasarkan lokasi terdeteksi), tetapi keranjang & checkout memakai **Rupiah**. Pembeli bisa bingung soal harga yang akan dibayar.
- Pop-up negara berbahasa Inggris, sedangkan UI lain berbahasa Indonesia.

### INC-11 — Aksesibilitas interaksi
- Opsi ukuran S/M/L berupa `<div>` tanpa `role`/`tabindex`, sehingga tidak bisa dipilih dengan keyboard (WCAG 2.1.1).
- Tombol −/+ di keranjang dan tombol di pop-up tanpa nama aksesibel (WCAG 4.1.2).
- Input checkout (e-mail, nama, HP, kota) tanpa label terhubung (WCAG 1.3.1).

### INC-12 — Validasi input checkout
"No. HP Penerima" menerima `abc`; e-mail ber-`type="text"`; tidak ada atribut `autocomplete` (WCAG 1.3.5). Validasi saat kirim **tidak diuji** (lihat TC-BB-15).

### INC-13 — Hydration mismatch
Console menampilkan "Hydration completed but contains mismatches" pada halaman produk, artinya HTML hasil server berbeda dengan render klien. Ini bisa menyebabkan konten berkedip atau teks tidak sinkron. Kemungkinan terkait mata uang/lokasi yang ditentukan di klien (dugaan, perlu dicek pengembang).

---
## Observasi (bukan defect)
- **OBS-01:** "Change country/region" pada pop-up memindahkan halaman ke `/products` tanpa menampilkan pemilih negara (MT-BB-01). Belum pasti apakah ini defect, jadi perlu diulang manual.
- **OBS-02:** HTML disajikan `cache-control: no-store` (selalu *Miss* di CloudFront). Pengukuran eksploratif sempat mencatat 2.156 ms dan 2.613 ms pada request pertama; run final p95 1.173 ms (lulus).
- **OBS-03:** 100 file JS (±1,8 MB) dan 131 resource di beranda. Pertimbangkan code-splitting dan lazy-load.
- **OBS-04:** Membuka halaman checkout membuat sesi checkout bernomor (`/checkout/17576486`) walau tidak ada pesanan. Ini wajar untuk abandoned-cart, tetapi perlu diketahui pemilik.
- **Positif:** XSS pada pencarian tertangani, produk fiktif 404, `nosniff`/Referrer-Policy/Permissions-Policy terpasang, batas bawah jumlah keranjang benar, alamat dibatasi 250 karakter, tampilan seluler baik.
