# 05 — Hasil Uji Manual (3 kategori)

Tanggal: 14 Nov 2026, 12:05–12:20 WIB. Browser Chromium; lokasi terdeteksi situs = India (mata uang USD).

> **Transparansi:** eksekusi di bawah dilakukan oleh asisten AI lewat browser yang dikendalikan langkah demi langkah, dengan screenshot dan teks DOM sebagai bukti. Agar sah sebagai uji manual mahasiswa, **ulangi setiap langkah sendiri** lalu isi kolom *Dieksekusi oleh / Tanggal*. Tetap patuhi batasan etika di `docs/01` §1.3.

## 5.1 Black-box
| ID | Langkah | Diharapkan | Aktual | Status | Bukti | Dieksekusi oleh / Tgl |
|---|---|---|---|---|---|---|
| MT-BB-01 | Buka beranda → pop-up "You're browsing from India" → klik "Change country/region" | Muncul pemilih negara | Pop-up tertutup lalu halaman pindah ke `/products`; pemilih negara tidak terlihat | ⚠️ Perlu diulang | `evidence/screenshots/MT-BB-01_popup-deteksi-negara.jpg` | |
| MT-BB-02 | Bandingkan mata uang `/products` vs `/cart` | Konsisten | Katalog & detail: **USD** ($37.29); keranjang & checkout: **Rp** 680,000 | ❌ INC-10 | `MT-BB-02_katalog-mata-uang-USD.jpg`, `INC-01_…jpg` | |
| MT-BB-03a/b | Filter harga "$28.52–$32.90", lalu "$32.90 +" | Harrington Jacket (Black) $32.90 hanya di satu rentang | Muncul di **kedua** rentang | ❌ INC-02 | `INC-02a_…jpg`, `INC-02b_…jpg` | |
| MT-BB-04 | Klik ikon Cari → ketik `suede` → Enter | Hasil relevan | URL `/products?search=suede`, 6 produk suede | ✅ | `MT-BB-04_panel-pencarian.jpg` | |
| MT-BB-05a | Detail "Black Suede Jacket" → klik "Tambah Ke Keranjang" tanpa ukuran | Pesan pilih ukuran | "Silakan pilih size" | ✅ (bahasa campur, INC-10) | – | |
| MT-BB-05b | Pilih ukuran M (redup) | Tidak bisa ditambah | Tombol berubah menjadi "**Notify Me**" (bahasa Inggris) | ✅ fungsi / ❌ INC-10 | – | |
| MT-BB-05c | Pilih ukuran S → Tambah Ke Keranjang | Badge keranjang = 1 | Badge 1 | ✅ | `MT-BB-06_…jpg` | |
| MT-BB-07 | Baca blok kupon halaman produk | Teks benar | "Kamu memiliki 1 **Diskontersedia**" (kurang spasi) | ❌ INC-06 | teks DOM (lihat INC-06) | |
| MT-BB-08 | Keranjang: stok tersisa 1 → klik "+" | "+" nonaktif / pesan batas stok | Jumlah jadi **2**, item abu-abu, total "Rp 0", Checkout nonaktif, keterangan stok **hilang**, tanpa pesan | ❌ INC-01 | `INC-01_jumlah-melebihi-stok-total-Rp0.jpg` | |
| MT-BB-09 | Klik "−" (2 → 1) | Normal kembali | Total Rp 680,000, "Hanya tersisa 1 stock." | ✅ | – | |
| MT-BB-10 | Klik "−" (1 → 0) | Tetap 1 | Tetap 1 | ✅ | `MT-BB-10_jumlah-batas-bawah-1.jpg` | |
| MT-BB-11 | Klik "Hapus" | Keranjang kosong | "Keranjang Kosong" | ✅ | – | |
| MT-BB-12 | Viewport 375×812 di `/products` | Tanpa scroll horizontal, target sentuh ≥ 24 px | scrollWidth 375 = lebar layar; 0 target < 24 px | ✅ | `MT-BB-12_tampilan-seluler-375px.jpg` | |
| MT-BB-13 | Checkout: ketik 251 karakter di "Detail Alamat" | Berhenti di 250 | 250, "250 / 250" | ✅ | – | |
| MT-BB-14 | Checkout: No. HP = `abc` | Ditolak | Diterima di field | ❌ INC-12 | – | |
| MT-BB-14b | Checkout: e-mail = `bukan-email` | Peringatan | Tidak ada peringatan saat diketik (validasi saat kirim tidak diuji) | ⚠️ INC-12 | – | |
| TC-BB-15 | Klik "Order Sekarang" dengan field kosong | – | **Tidak dieksekusi**: diblokir pengaman (risiko pesanan nyata) | ⏸️ | – | |
| MT-BB-16 | Buka `/orders` tanpa login | Halaman akun | Redirect ke `/account`, "Tidak ada pesanan", tombol Login/Daftar | ✅ | – | |

## 5.2 Grey-box
| ID | Langkah | Aktual | Status |
|---|---|---|---|
| MT-GB-01 | Buka beranda pertama kali, lalu periksa `document.cookie` & resource | Tanpa banner persetujuan; cookie `_ga`, `_gcl_au`, `_fbp`, `_clck`, `_clsk` sudah terpasang; domain pelacak dimuat: googletagmanager, connect.facebook.net, clarity.ms (perekam sesi), ad.doubleclick.net, analytics.google.com | ❌ INC-08 |
| MT-GB-02 | Klik filter harga sambil memantau resource | `GET api.plugo.world/v1/shop/10268/products?…minPrice=520000&maxPrice=600000` lalu `…minPrice=600000&maxPrice=680000`. Batas 600000 dipakai di kedua rentang. | ❌ akar INC-02 |
| MT-GB-03 | Baca console | `Hydration completed but contains mismatches.` (3×). Error 404 berasal dari test AT-09/AT-10 sendiri, bukan defect. | ❌ INC-13 |
| MT-GB-04 | Pohon aksesibilitas halaman produk, keranjang, checkout | Pilihan ukuran berupa `<div>` tanpa `role`/`tabindex`; tombol −/+ keranjang tanpa nama; 4 input checkout tanpa label terhubung; tombol pop-up tanpa nama aksesibel | ❌ INC-11 |
| MT-GB-05 | Header HTML | `cache-control: no-store`, `x-cache: Miss from cloudfront` → setiap halaman diambil dari server asal | ℹ️ OBS-02 |
| TC-GB-08 | GET API Plugo dengan min>max, negatif, non-numerik | **Tidak dieksekusi**: diblokir pengaman (sistem pihak ketiga tanpa izin) | ⏸️ |

## 5.3 White-box terbatas (kode JavaScript klien)
| ID | Temuan di kode | Dampak | Status |
|---|---|---|---|
| MT-WB-01 | Komponen daftar produk menyusun `e.minPrice = n.minPrice ?? 0, e.maxPrice = n.maxPrice` dan meneruskannya ke API. Rentang UI dibentuk dengan titik batas yang dipakai bersama (…600000 / 600000…), sementara API inklusif di kedua ujung. | Produk di harga batas tampil ganda | ❌ INC-02 |
| MT-WB-02 | `notifyMeCustomText \|\| 'Notify Me'`: teks bawaan tema berbahasa Inggris dipakai bila toko tidak mengisi teks kustom | Bahasa campur | ❌ INC-10 |
| MT-WB-03 | Kamus bahasa Indonesia: `` Ah=`Hanya tersisa {{value}} stock.` `` | Bahasa campur ("stock") | ❌ INC-10 |
| MT-WB-04 | Opsi ukuran: `<div class="… cursor-pointer …">S</div>` tanpa `role="radio"`/`tabindex` | Tidak bisa dipilih dengan keyboard/pembaca layar | ❌ INC-11 |
| MT-WB-05 | 100 file JS dari CloudFront, total ±1.819 KB; halaman beranda memuat 131 resource | Beban awal berat untuk jaringan seluler | ℹ️ OBS-03 |

## 5.4 Ringkasan
| Kategori | Dieksekusi | Lulus | Gagal/temuan | Tidak dieksekusi |
|---|---|---|---|---|
| Black-box | 17 | 9 | 7 (+1 perlu diulang) | 1 |
| Grey-box | 5 | 0 | 4 (+1 observasi) | 1 |
| White-box terbatas | 5 | – | 4 (+1 observasi) | – |
