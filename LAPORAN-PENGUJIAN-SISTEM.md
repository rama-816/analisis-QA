# LAPORAN PENGUJIAN SISTEM
## Website Toko Online SAINTP JAKARTA (https://www.saintpjkt.com)
### Berbasis ISO/IEC/IEEE 29119-1:2022, ISO/IEC/IEEE 29119-5:2024, ISO/IEC 25010:2023, ISO/IEC 25040:2024, IEEE 1012-2024, dan IEEE 730-2026

| | |
|---|---|
| Disusun oleh | *(Rama Achmad Fadillah — 231011402168)* |
| Mata kuliah | *Testing QA & Perangkat Lunak* |
| Dosen pengampu | *Asep Erlan Maulana S.KOM., M.KOM* |
| Program studi / kampus | *(Teknik Informatika, Universitas Pamulang)* |
| Tanggal pengujian | 14 November 2026, 12:05–12:20 WIB |
| Versi laporan | 1.0 |

---

## DAFTAR ISI
1. [Pendahuluan](#bab-1-pendahuluan)
2. [Landasan Teori & Standar Acuan](#bab-2-landasan-teori--standar-acuan)
3. [Objek Pengujian](#bab-3-objek-pengujian)
4. [Metodologi & Rencana Pengujian](#bab-4-metodologi--rencana-pengujian)
5. [Desain Kasus Uji](#bab-5-desain-kasus-uji)
6. [Hasil Pengujian Manual](#bab-6-hasil-pengujian-manual)
7. [Hasil Pengujian Otomatis](#bab-7-hasil-pengujian-otomatis)
8. [Laporan Insiden (Defect)](#bab-8-laporan-insiden-defect)
9. [Evaluasi Mutu ISO/IEC 25010:2023](#bab-9-evaluasi-mutu-isoiec-250102023)
10. [Hasil Wawancara Praktisi QA](#bab-10-hasil-wawancara-praktisi-qa)
11. [Kesimpulan & Saran](#bab-11-kesimpulan--saran)
12. [Daftar Pustaka](#daftar-pustaka)
13. [Lampiran](#lampiran)

---

## BAB 1 PENDAHULUAN

### 1.1 Latar Belakang
Toko online menjadi saluran penjualan utama bagi banyak usaha kecil dan menengah di Indonesia. Kesalahan pada katalog, keranjang, atau checkout langsung berdampak pada pendapatan dan kepercayaan pembeli, sementara kelemahan keamanan dan privasi dapat merugikan pengunjung. Karena itu, pengujian perangkat lunak yang sistematis dan mengikuti standar internasional diperlukan untuk menilai mutu sebuah sistem.

Laporan ini menguji website toko online **SAINTP JAKARTA**, brand pakaian lokal berskala usaha kecil–menengah, dengan pendekatan pengujian **manual** (black-box, grey-box, white-box) dan **otomatis**. Acuannya adalah standar ISO/IEC/IEEE yang terbit tahun 2022–2026.

### 1.2 Rumusan Masalah
1. Bagaimana menerapkan proses dan teknik pengujian sesuai ISO/IEC/IEEE 29119 pada website toko online produksi?
2. Defect apa saja yang ditemukan melalui pengujian manual (black-box, grey-box, white-box) dan otomatis?
3. Bagaimana mutu website ditinjau dari karakteristik ISO/IEC 25010:2023?

### 1.3 Tujuan
1. Merancang dan mengeksekusi kasus uji berbasis teknik EP, BVA, decision table, dan state transition.
2. Menyusun suite uji otomatis keyword-driven sesuai ISO/IEC/IEEE 29119-5:2024.
3. Mendokumentasikan insiden dan memberi rekomendasi perbaikan.
4. Mengevaluasi mutu produk menurut ISO/IEC 25010:2023 dengan kerangka ISO/IEC 25040:2024.

### 1.4 Batasan Masalah
- Website adalah **sistem produksi milik pihak lain tanpa izin tertulis**. Pengujian dibatasi pada aktivitas yang juga dilakukan pengunjung biasa: tanpa membuat pesanan, tanpa login/registrasi, tanpa uji beban, dan tanpa probe API pihak ketiga.
- White-box terbatas pada **kode JavaScript sisi klien** yang dikirim ke publik; kode server (SaaS Plugo) tertutup.
- Satu browser (Chromium), dua viewport (1280×720 & 375×812), satu lokasi jaringan (terdeteksi India → mata uang USD).
- Hasil berlaku pada tanggal pengujian.

### 1.5 Manfaat
- **Bagi pemilik toko:** daftar prioritas perbaikan keamanan, privasi, aksesibilitas, dan fungsi keranjang.
- **Bagi mahasiswa:** praktik pengujian berbasis standar internasional pada sistem nyata.
- **Bagi pembaca:** contoh pengujian etis terhadap sistem produksi.

---

## BAB 2 LANDASAN TEORI & STANDAR ACUAN

### 2.1 Pengujian Perangkat Lunak
ISO/IEC/IEEE 29119-1:2022 mendefinisikan pengujian sebagai aktivitas untuk memberikan informasi tentang mutu test item dan risikonya. Teknik desain uji dikelompokkan menjadi:
- **Berbasis spesifikasi (black-box):** kasus uji diturunkan dari perilaku yang diharapkan tanpa melihat kode. Contohnya Equivalence Partitioning (EP), Boundary Value Analysis (BVA), decision table, dan state transition.
- **Berbasis struktur (white-box):** kasus uji diturunkan dari struktur internal kode.
- **Berbasis pengalaman:** exploratory testing, error guessing.

**Grey-box** menggabungkan keduanya. Penguji berinteraksi lewat antarmuka sambil memakai pengetahuan parsial tentang sistem (header HTTP, request API, struktur DOM, penyimpanan lokal).

### 2.2 Teknik yang Dipakai
| Teknik | Prinsip |
|---|---|
| Equivalence Partitioning | Membagi domain input menjadi kelas yang diperlakukan sama; satu wakil per kelas. |
| Boundary Value Analysis | Menguji nilai tepat di batas, batas−1, dan batas+1, tempat cacat sering muncul. |
| Decision Table | Memetakan kombinasi kondisi ke aksi/hasil. |
| State Transition | Menguji perpindahan status objek beserta pemicunya. |
| Keyword-driven testing | Langkah uji disusun dari kata kunci yang dapat dipakai ulang (ISO/IEC/IEEE 29119-5:2024). |

### 2.3 Standar Acuan (terbit 2022–2026)
| Standar | Terbit | Peran dalam laporan ini |
|---|---|---|
| ISO/IEC/IEEE 29119-1:2022 — Software testing: General concepts | 2022-01 | Konsep, kategori teknik, model proses uji |
| ISO/IEC/IEEE 29119-5:2024 — Keyword-driven testing | 2024-12 | Arsitektur suite otomatis |
| ISO/IEC 25010:2023 — Product quality model | 2023-11 | 9 karakteristik mutu untuk tujuan & evaluasi |
| ISO/IEC 25040:2024 — Quality evaluation framework | 2024-09 | Kerangka proses evaluasi mutu |
| IEEE Std 1012-2024 — Verification & Validation | terbit 2025-08 | Integrity level & tugas V&V |
| IEEE Std 730-2026 — SQA Processes | terbit 2026-08 | Bukti objektif QA, pelacakan ketidaksesuaian |

Standar yang **ditolak** karena terbit 2021: ISO/IEC/IEEE 29119-2, -3, -4:2021. IEEE 829-2008 ditolak karena sudah usang.

### 2.4 Penelitian Terdahulu (Jurnal SINTA 1–3)
| Kode | Penelitian | Jurnal (peringkat) | Relevansi |
|---|---|---|---|
| J1 | Kurniasari & Rochimah (2025), evaluasi framework uji web berbasis *performance efficiency* ISO 25010 | IJEECS (SINTA 1) | Dasar uji performa & pemilihan alat otomasi |
| J2 | Ismiati, Aditiawan, & Nurlaili (2024), black-box EP + cause-effect graph pada sistem arsip; 58 kasus, 8 tidak sesuai | JUTIF (SINTA 2) | Dasar EP & decision table; menyebut tiga metode white/black/grey-box |
| J3 | Banjarnahor & Istiyowati (2022), smoke automation & regression testing data-driven | Jurnal RESTI (SINTA 2) | Dasar uji regresi otomatis & data-driven |

---

## BAB 3 OBJEK PENGUJIAN

### 3.1 Profil Website
| Atribut | Keterangan |
|---|---|
| URL | https://www.saintpjkt.com |
| Pemilik | SAINTP JAKARTA, brand pakaian lokal (perusahaan) |
| Jenis | Toko online: katalog, pencarian, filter, keranjang, checkout, akun |
| Platform | SaaS Plugo (`api.plugo.world`), front-end Nuxt (SSR), CDN CloudFront |
| Produk | ±20 produk (jaket, kaos, celana), harga Rp 375.000–Rp 680.000 |

### 3.2 Kesesuaian dengan Kriteria Tugas
| Kriteria | Pemenuhan |
|---|---|
| Hasil aplikasi RPL / portal | Aplikasi web e-commerce lengkap (SSR + REST API) |
| Skala bisnis medium ke bawah | Brand tunggal, ±20 produk, satu gudang di Jakarta Selatan, pengiriman Senin–Sabtu 09.00–15.00 |
| Skala pengunjung medium ke bawah | Toko brand tunggal (bukan marketplace); stok per ukuran tinggal 1 dan banyak produk "Stok Habis" |
| Dibuat perusahaan/komunitas | Dioperasikan perusahaan pemilik brand di atas platform perusahaan Plugo |

### 3.3 Fitur dalam Ruang Lingkup
| ID | Fitur | Prioritas risiko |
|---|---|---|
| F01 | Beranda & pop-up negara/mata uang | 4 |
| F02 | Katalog, pencarian, filter, urutan | 2 |
| F03 | Detail produk & pilihan ukuran | 2 |
| F04 | Keranjang | 1 |
| F05 | Form checkout (tanpa kirim) | 1 |
| F06 | Halaman akun tanpa login | 4 |
| F07 | Keamanan header, privasi, SEO, aksesibilitas, performa | 3 |

### 3.4 Etika Pengujian
| Dilakukan | Tidak dilakukan (butuh izin tertulis) |
|---|---|
| Menjelajah, mencari, memfilter | Membuat pesanan |
| Mengubah keranjang lalu mengosongkannya kembali | Login/registrasi |
| Mengisi form checkout tanpa mengirim | Probe API Plugo dengan parameter tidak wajar |
| Membaca header, cookie, console, kode JS publik | Uji beban, scanner kerentanan, injeksi ke server |
| ±60 request GET dengan jeda 0,8–1 detik | Brute force, fuzzing |

---

## BAB 4 METODOLOGI & RENCANA PENGUJIAN

### 4.1 Model Proses (ISO/IEC/IEEE 29119-1:2022)
```mermaid
flowchart LR
  A[Perencanaan<br/>analisis risiko] --> B[Desain & implementasi<br/>kasus uji]
  B --> C[Set-up lingkungan<br/>browser, viewport]
  C --> D[Eksekusi manual<br/>black/grey/white-box]
  D --> E[Eksekusi otomatis<br/>suite keyword-driven]
  E --> F[Pelaporan insiden]
  F --> G[Evaluasi mutu<br/>ISO 25010/25040]
```

### 4.2 Integrity Level (IEEE 1012-2024)
Level **2** (penilaian penguji): kegagalan berdampak finansial terbatas dan tidak menyangkut keselamatan. Tugas V&V yang dipilih: analisis kode klien, uji sistem, uji regresi otomatis, dan pelaporan anomali.

### 4.3 Kategori Pengujian
| Kategori | Bentuk | Alat |
|---|---|---|
| Manual black-box | Skrip uji + eksplorasi | Browser |
| Manual grey-box | Aksi UI + pengamatan header/cookie/request/DOM | Browser DevTools |
| Manual white-box (terbatas) | Review bundel JS publik | DevTools / pencarian teks kode |
| Otomatis | 26 kasus keyword-driven | `tests/automated/saintp-suite.js` (fetch + DOMParser) |

### 4.4 Lingkungan
Chromium (browser bawaan aplikasi Claude desktop); viewport 1280×720 dan 375×812; lokasi terdeteksi India (USD); data produksi apa adanya.

### 4.5 Kriteria Keluar
1. Semua kasus prioritas 1–2 yang aman dieksekusi; kasus berisiko didokumentasikan.
2. Suite otomatis tuntas tanpa kegagalan tak terduga.
3. p95 waktu respons HTML ≤ 2.000 ms.
4. Setiap insiden memiliki langkah reproduksi, bukti, severity, dan karakteristik ISO 25010.

---

## BAB 5 DESAIN KASUS UJI

### 5.1 Pencarian — Equivalence Partitioning & BVA
| ID | Kelas/batas | Input | Hasil yang diharapkan |
|---|---|---|---|
| AT-03 | EP valid | `suede` | ≥1 hasil relevan |
| AT-04 | EP tidak cocok | `zzqxnotfound123` | 0 hasil |
| AT-05 | EP huruf besar | `SUEDE` | Sama dengan `suede` |
| AT-06 | BVA panjang | 1 / 100 / 255 / 1000 karakter | Tanpa error 5xx |
| AT-07 | EP karakter khusus | `<script>alert(1)</script>` | Tidak dipantulkan mentah |

### 5.2 Filter Harga — BVA
Rentang di UI: `<$24.68`, `$24.68–28.52`, `$28.52–32.90`, `$32.90+` (di API: `520000–600000`, `600000–680000`).
Produk uji di **nilai batas**: Harrington Jacket (Black) = $32.90 = Rp 600.000. Hasil yang diharapkan: muncul di **tepat satu** rentang.

### 5.3 Detail Produk — Decision Table
| Aturan | Ukuran dipilih | Stok ukuran | Hasil yang diharapkan |
|---|---|---|---|
| R1 | Tidak | – | Pesan "pilih ukuran" |
| R2 | Ya | Habis | Tidak bisa ditambah ke keranjang |
| R3 | Ya | Tersedia | Masuk keranjang, badge +1 |

### 5.4 Keranjang — BVA & State Transition
Stok ukuran S = 1.

| ID | Aksi | Nilai | Hasil yang diharapkan |
|---|---|---|---|
| MT-BB-08 | + | 1 → 2 (batas+1) | "+" nonaktif / pesan stok |
| MT-BB-09 | − | 2 → 1 | Normal kembali |
| MT-BB-10 | − | 1 → 0 (batas−1) | Tetap 1 |
| MT-BB-11 | Hapus | – | Keranjang kosong |

```mermaid
stateDiagram-v2
  [*] --> Kosong
  Kosong --> BerisiValid: tambah item
  BerisiValid --> MelebihiStok: + melewati stok
  MelebihiStok --> BerisiValid: −
  BerisiValid --> Checkout: klik Checkout
  BerisiValid --> Kosong: Hapus
```

### 5.5 Checkout — EP & BVA (tanpa mengirim)
| ID | Field | Input | Hasil yang diharapkan |
|---|---|---|---|
| MT-BB-13 | Detail alamat (maks 250) | 251 karakter | Berhenti di 250 |
| MT-BB-14 | No. HP | `abc` | Ditolak |
| MT-BB-14b | E-mail | `bukan-email` | Peringatan format |
| TC-BB-15 | Kirim form kosong | klik "Order Sekarang" | *Tidak dieksekusi (butuh izin)* |

### 5.6 Grey-box & White-box
| ID | Fokus | Hasil yang diharapkan |
|---|---|---|
| AT-13..17 | Header keamanan HTTP | HSTS ≥ 1 tahun, anti-clickjacking, nosniff, kebijakan referrer/permission, tanpa X-Powered-By |
| MT-GB-01 | Cookie & pelacak pada kunjungan pertama | Tidak aktif sebelum persetujuan |
| MT-GB-02 | Request API saat filter | Parameter rentang tidak tumpang-tindih |
| MT-GB-03 | Console | Tanpa error |
| MT-GB-04 | Aksesibilitas DOM | Elemen interaktif punya nama & dapat difokus |
| MT-WB-01..05 | Kode klien: logika filter, fallback teks, kamus terjemahan, semantik ukuran, ukuran bundel | Logika benar, satu bahasa, semantik HTML tepat |

---

## BAB 6 HASIL PENGUJIAN MANUAL

### 6.1 Black-box
| ID | Skenario | Hasil aktual | Status |
|---|---|---|---|
| MT-BB-01 | Pop-up negara → "Change country/region" | Pindah ke `/products`, pemilih negara tidak tampil | ⚠️ Perlu diulang |
| MT-BB-02 | Konsistensi mata uang | Katalog USD, keranjang/checkout Rupiah | ❌ INC-10 |
| MT-BB-03 | Filter harga di batas $32.90 | Produk tampil di **dua** rentang | ❌ INC-02 |
| MT-BB-04 | Cari "suede" | 6 hasil relevan | ✅ |
| MT-BB-05a | Tambah tanpa ukuran | "Silakan pilih size" | ✅ |
| MT-BB-05b | Ukuran habis | Tombol jadi "Notify Me" (bahasa Inggris) | ✅ fungsi / ❌ INC-10 |
| MT-BB-05c | Ukuran tersedia | Badge keranjang 1 | ✅ |
| MT-BB-07 | Review teks kupon | "1 Diskontersedia" | ❌ INC-06 |
| MT-BB-08 | "+" melewati stok | Jumlah 2, total Rp 0, tanpa pesan | ❌ INC-01 |
| MT-BB-09 | "−" ke 1 | Normal kembali | ✅ |
| MT-BB-10 | "−" di 1 | Tetap 1 | ✅ |
| MT-BB-11 | Hapus | Keranjang kosong | ✅ |
| MT-BB-12 | Viewport 375 px | Tanpa scroll horizontal | ✅ |
| MT-BB-13 | Alamat 251 karakter | Terhenti di 250 | ✅ |
| MT-BB-14 | HP `abc` | Diterima | ❌ INC-12 |
| MT-BB-14b | E-mail `bukan-email` | Tanpa peringatan saat diketik | ⚠️ INC-12 |
| MT-BB-16 | `/orders` tanpa login | Halaman akun, "Tidak ada pesanan" | ✅ |
| TC-BB-15 | Kirim form kosong | Tidak dieksekusi (risiko pesanan nyata) | ⏸️ |

### 6.2 Grey-box
| ID | Hasil aktual | Status |
|---|---|---|
| MT-GB-01 | Tanpa banner persetujuan; cookie `_ga`, `_gcl_au`, `_fbp`, `_clck`, `_clsk` langsung aktif; memuat Google Tag Manager/Analytics, Facebook Pixel, DoubleClick, Microsoft Clarity | ❌ INC-08 |
| MT-GB-02 | Request API `minPrice=520000&maxPrice=600000` dan `minPrice=600000&maxPrice=680000`: batas 600000 dipakai bersama | ❌ akar INC-02 |
| MT-GB-03 | "Hydration completed but contains mismatches" | ❌ INC-13 |
| MT-GB-04 | Ukuran berupa `<div>` tanpa role/tabindex; tombol −/+ & input checkout tanpa nama | ❌ INC-11 |
| MT-GB-05 | HTML `cache-control: no-store`, CloudFront selalu *Miss* | ℹ️ Observasi |
| TC-GB-08 | Probe API Plugo nilai batas: tidak dieksekusi (sistem pihak ketiga) | ⏸️ |

### 6.3 White-box (Kode Klien)
| ID | Temuan | Status |
|---|---|---|
| MT-WB-01 | Komponen daftar produk meneruskan `minPrice/maxPrice` ke API; rentang UI berbagi titik batas, API inklusif dua sisi | ❌ INC-02 |
| MT-WB-02 | `notifyMeCustomText \|\| 'Notify Me'`: fallback bahasa Inggris | ❌ INC-10 |
| MT-WB-03 | String terjemahan `Hanya tersisa {{value}} stock.` | ❌ INC-10 |
| MT-WB-04 | Opsi ukuran `<div class="cursor-pointer">` tanpa semantik | ❌ INC-11 |
| MT-WB-05 | 100 file JS, ±1.819 KB; 131 resource di beranda | ℹ️ Observasi |

### 6.4 Rekapitulasi Manual
| Kategori | Dieksekusi | Lulus | Temuan | Observasi/ulang | Tidak dieksekusi |
|---|---|---|---|---|---|
| Black-box | 17 | 9 | 7 | 1 | 1 |
| Grey-box | 5 | 0 | 4 | 1 | 1 |
| White-box | 5 | – | 4 | 1 | – |
| **Total** | **27** | **9** | **15** | **3** | **2** |

---

## BAB 7 HASIL PENGUJIAN OTOMATIS

### 7.1 Rancangan Suite
`tests/automated/saintp-suite.js` dijalankan di konsol browser:
- **Keyword teknis:** `openPage(path)` (GET + jeda 800 ms + parse DOM), `assert(cond, msg)`.
- **Keyword bisnis:** `searchProducts(kw)`, `productNames(doc)`.
- **Runner:** `tc(id, teknik, deskripsi, fn, expectFail)`. Kasus bertanda `expectFail` menyatakan perilaku yang diharapkan; bila gagal, statusnya "GAGAL (defect INC-xx)".

### 7.2 Hasil (14 Nov 2026, 12:18 WIB)
| Total | Lulus | Defect terkonfirmasi | Gagal tak terduga |
|---|---|---|---|
| 26 | 20 | 6 | 0 |

| ID | Uji | Status | Aktual |
|---|---|---|---|
| AT-01 | Beranda 200 | ✅ | 200, 801 ms |
| AT-02 | Katalog tampil | ✅ | 12 produk |
| AT-03 | Cari "suede" | ✅ | 6 relevan |
| AT-04 | Kata acak | ✅ | 0 hasil |
| AT-05 | Huruf besar = kecil | ✅ | identik |
| AT-06 ×4 | BVA panjang 1/100/255/1000 | ✅ | 200, 348–578 ms |
| AT-07 | `<script>` tidak dipantulkan | ✅ | ter-encode |
| AT-08 | Kategori Outerwear | ✅ | 6 produk konsisten |
| AT-09 | Produk fiktif → 404 | ✅ | 404 |
| AT-10 | Kategori fiktif → 404 | ❌ INC-09 | 200 (soft-404) |
| AT-11 | Detail produk lengkap | ✅ | lengkap |
| AT-13 | HSTS ≥ 1 tahun | ❌ INC-03 | 86400 |
| AT-14 | Anti-clickjacking | ❌ INC-04 | tidak ada |
| AT-15 | nosniff | ✅ | ada |
| AT-16 | Referrer/Permissions-Policy | ✅ | ada |
| AT-17 | Tanpa X-Powered-By | ❌ INC-05 | Nuxt |
| AT-18 | `lang` html | ✅ | `id` |
| AT-19 | Meta description | ✅ | ada |
| AT-20 | Satu `<h1>` | ❌ INC-07 | 0 |
| AT-21 | Semua gambar ber-alt | ❌ INC-07 | 4/11 tanpa alt |
| AT-22 | robots.txt | ✅ | 200 |
| AT-23 | sitemap.xml | ✅ | 200 |
| AT-24 | p95 HTML ≤ 2.000 ms | ✅ | p50 333 ms, p95 1.173 ms |

### 7.3 Pelajaran dari Otomasi
Pemeriksaan teks "Diskontersedia" pada HTML mentah **lulus palsu (false pass)**, karena teks tersebut baru cacat setelah dirender JavaScript. Pada aplikasi SSR + hydration, sebagian verifikasi harus dilakukan pada DOM yang sudah dirender, sehingga kasus ini dipindah ke uji manual (MT-BB-07).

---

## BAB 8 LAPORAN INSIDEN (DEFECT)

| ID | Judul | Severity | Karakteristik ISO 25010:2023 |
|---|---|---|---|
| INC-01 | Jumlah keranjang dapat melebihi stok tanpa pesan; total Rp 0 | **Sedang** | Functional correctness; user error protection |
| INC-02 | Produk di harga batas muncul di dua rentang filter | Rendah | Functional correctness |
| INC-03 | HSTS hanya 1 hari | Rendah | Security |
| INC-04 | Tanpa perlindungan clickjacking | **Sedang** | Security |
| INC-05 | `X-Powered-By: Nuxt` terekspos | Info | Security |
| INC-06 | Teks "Diskontersedia" | Rendah | Interaction capability |
| INC-07 | Beranda tanpa `<h1>`; 4/11 gambar tanpa alt | Rendah | Interaction capability (aksesibilitas) |
| INC-08 | Pelacak & cookie aktif tanpa persetujuan | **Sedang** | Security — confidentiality (privasi) |
| INC-09 | Soft-404 kategori fiktif | Rendah | Functional correctness |
| INC-10 | Bahasa & mata uang tidak konsisten | Rendah | Interaction capability |
| INC-11 | Ukuran, tombol −/+, dan input checkout tidak aksesibel | **Sedang** | Interaction capability (aksesibilitas) |
| INC-12 | HP menerima huruf; e-mail `type="text"`; tanpa autocomplete | Rendah | Functional correctness |
| INC-13 | Hydration mismatch Nuxt | Rendah | Reliability |

**Rincian insiden prioritas**

**INC-01 — Jumlah melebihi stok**
*Langkah:* pilih Black Suede Jacket ukuran S (stok 1) → tambah ke keranjang → klik "+".
*Diharapkan:* "+" nonaktif atau muncul pesan stok tidak cukup.
*Aktual:* jumlah 2, item abu-abu, total "Rp 0", Checkout nonaktif, dan keterangan stok malah hilang. Checkout tetap terkunci, jadi integritas data aman, tetapi pengguna tidak tahu penyebabnya.
*Bukti:* `evidence/screenshots/INC-01_jumlah-melebihi-stok-total-Rp0.jpg`.

**INC-04 — Clickjacking**
CSP hanya `object-src 'none'; base-uri 'self'`, tanpa `X-Frame-Options`/`frame-ancestors`, sehingga halaman toko termasuk checkout dapat disisipkan dalam iframe situs lain. Diuji pasif melalui header.

**INC-08 — Pelacak tanpa persetujuan**
Pada kunjungan pertama, tanpa banner apa pun, sudah dimuat Google Tag Manager/Analytics, Facebook Pixel, DoubleClick, dan Microsoft Clarity (perekam sesi), dengan cookie `_ga`, `_gcl_au`, `_fbp`, `_clck`, `_clsk`. Kesesuaian dengan UU No. 27/2022 tentang Pelindungan Data Pribadi perlu dikaji ahli hukum; laporan ini tidak menyimpulkan pelanggaran.

**INC-11 — Aksesibilitas**
Opsi ukuran berupa `<div>` tanpa `role`/`tabindex`, sehingga tidak bisa dipilih dengan keyboard (WCAG 2.1.1). Tombol −/+ tanpa nama aksesibel (WCAG 4.1.2), dan input checkout tanpa label terhubung (WCAG 1.3.1).

**INC-02 — Filter harga**
Harrington Jacket (Black) $32.90 / Rp 600.000 muncul pada rentang "$28.52–$32.90" dan "$32.90+". Akar masalah (white-box + grey-box): rentang berbagi titik batas 600000, sementara API inklusif di kedua ujung.
*Bukti:* `INC-02a_filter-28.52-32.90.jpg`, `INC-02b_filter-32.90-plus.jpg`.

Rincian seluruh insiden ada di `docs/07-laporan-insiden.md`.

**Temuan positif:** XSS pada pencarian tertangani, produk fiktif mengembalikan 404, `nosniff`/Referrer-Policy/Permissions-Policy terpasang, batas bawah keranjang benar, alamat dibatasi 250 karakter, dan tampilan seluler responsif.

---

## BAB 9 EVALUASI MUTU ISO/IEC 25010:2023

Proses evaluasi mengikuti kerangka ISO/IEC 25040:2024: menetapkan kebutuhan evaluasi → menentukan ukuran → merancang → mengeksekusi → menyimpulkan.

| Karakteristik | Ukuran | Hasil | Penilaian |
|---|---|---|---|
| Functional suitability | Kasus fungsional lulus/dieksekusi | Alur inti berjalan; cacat di batas stok, filter, soft-404, validasi HP | **Cukup baik** |
| Performance efficiency | p50/p95 HTML (15 sampel) | p50 333 ms, p95 1.173 ms; JS ±1,8 MB | **Baik** |
| Security | Kontrol header & refleksi input | 3/6 lulus (XSS, nosniff, kebijakan referrer/permission) | **Cukup** |
| Privasi (confidentiality) | Pelacak sebelum persetujuan | 9 domain pelacak, 5 cookie | **Perlu perbaikan** |
| Interaction capability | Aksesibilitas, konsistensi, responsif | Responsif ✅; aksesibilitas & konsistensi ✗ | **Cukup** |
| Reliability | Error console | Hydration mismatch | **Cukup** |
| Compatibility | Viewport seluler | Lulus (Chromium saja) | **Baik**, cakupan terbatas |
| Maintainability, Flexibility, Safety | – | Tidak dievaluasi (kode server tertutup / di luar lingkup) | – |

**Pemenuhan kriteria keluar:** ✅ seluruh kasus aman prioritas 1–2 dieksekusi · ✅ suite otomatis tanpa gagal tak terduga · ✅ p95 1.173 ms ≤ 2.000 ms · ✅ 13 insiden terdokumentasi lengkap.

---

## BAB 10 HASIL WAWANCARA PRAKTISI QA

> *Bab ini diisi setelah wawancara nyata dengan praktisi QA/Software Tester berpengalaman ≥ 3 tahun. Jangan diisi dengan jawaban karangan. Panduan, lembar persetujuan, dan template transkrip ada di folder `wawancara/`.*

### 10.1 Profil Narasumber
| Kode | Jabatan | Pengalaman | Perusahaan/industri | Media & tanggal |
|---|---|---|---|---|
| A | | ___ tahun | | ☐ Online ☐ Offline — |

### 10.2 Ringkasan Jawaban
| Tema | Pernyataan kunci narasumber |
|---|---|
| Proses & standar yang dipakai di industri | |
| Teknik black/white/grey-box | |
| Otomasi & tools | |
| Etika menguji sistem produksi | |
| Penilaian atas temuan INC-01 & INC-08 | |
| Saran perbaikan strategi uji | |

### 10.3 Analisis
*(Bandingkan praktik narasumber dengan pengujian ini: apa yang divalidasi, apa yang dikritik, dan perubahan apa yang dilakukan.)*

---

## BAB 11 KESIMPULAN & SARAN

### 11.1 Kesimpulan
1. Proses dan teknik ISO/IEC/IEEE 29119-1:2022 dapat diterapkan secara **etis** pada website produksi dengan membatasi uji pada perilaku pengunjung biasa. Uji manual 3 kategori (27 kasus) dan suite otomatis keyword-driven sesuai 29119-5:2024 (26 kasus) berhasil dieksekusi.
2. Ditemukan **13 insiden** (4 Sedang, 8 Rendah, 1 Info). Yang terpenting: pelacak tanpa persetujuan, tidak ada perlindungan clickjacking, jumlah keranjang melebihi stok tanpa pesan, dan elemen yang tidak aksesibel.
3. Menurut ISO/IEC 25010:2023, website **layak dipakai** untuk skala kecil–menengah. Performance efficiency dan compatibility dinilai baik; security, privasi, dan interaction capability perlu perbaikan.

### 11.2 Saran untuk Pemilik Website
| Prioritas | Saran | Insiden |
|---|---|---|
| 1 | Banner persetujuan cookie; pelacak dimuat setelah setuju | INC-08 |
| 1 | `Content-Security-Policy: frame-ancestors 'self'`; HSTS 1 tahun; hapus X-Powered-By | INC-03/04/05 |
| 2 | Batasi "+" sesuai stok, tampilkan pesan | INC-01 |
| 2 | Perbaiki aksesibilitas (role radio, label, nama tombol, alt, h1) | INC-07/11 |
| 3 | Rentang filter setengah terbuka (`min ≤ x < max`) | INC-02 |
| 3 | Satukan bahasa & mata uang hingga checkout | INC-06/10 |
| 3 | Validasi HP numerik, `type="email"`, `autocomplete` | INC-12 |
| 4 | Status 404 untuk kategori fiktif; perbaiki hydration mismatch | INC-09/13 |

### 11.3 Saran untuk Pengujian Berikutnya
- Minta izin tertulis pemilik atau akses staging untuk menguji checkout, login, dan API (TC-BB-15, TC-GB-08).
- Tambahkan browser Firefox/Safari dan lokasi Indonesia (IDR).
- Bungkus suite ke Playwright dan jalankan di CI sebagai uji regresi.
- Lakukan audit aksesibilitas lengkap (WCAG 2.2) dan uji usability dengan pengguna nyata.

---

## DAFTAR PUSTAKA
[1] D. T. Kurniasari and S. Rochimah, "An evaluation model of website testing framework based on ISO 25010 performance efficiency," *Indones. J. Electr. Eng. Comput. Sci.*, vol. 37, no. 2, pp. 1130–1139, Feb. 2025, doi: 10.11591/ijeecs.v37.i2.pp1130-1139. (SINTA 1)

[2] S. Ismiati, F. P. Aditiawan, and A. L. Nurlaili, "Black box testing with the equivalence partitioning and cause effect graph method in archive information system," *J. Tek. Inform. (JUTIF)*, vol. 5, no. 4, pp. 981–990, Aug. 2024, doi: 10.52436/1.jutif.2024.5.4.1944. (SINTA 2)

[3] M. T. Banjarnahor and L. S. Istiyowati, "Smoke automation and regression testing on a peer-to-peer lending website with the data-driven testing method," *J. RESTI (Rekayasa Sist. Teknol. Inf.)*, vol. 6, no. 4, pp. 684–691, Aug. 2022, doi: 10.29207/resti.v6i4.4220. (SINTA 2)

[4] ISO/IEC/IEEE 29119-1:2022, *Software and systems engineering — Software testing — Part 1: General concepts*.

[5] ISO/IEC/IEEE 29119-5:2024, *Software and systems engineering — Software testing — Part 5: Keyword-driven testing*.

[6] ISO/IEC 25010:2023, *Systems and software engineering — SQuaRE — Product quality model*.

[7] ISO/IEC 25040:2024, *Systems and software engineering — SQuaRE — Quality evaluation framework*.

[8] IEEE Std 1012-2024, *IEEE Standard for System, Software, and Hardware Verification and Validation*.

[9] IEEE Std 730-2026, *IEEE Standard for Software Quality Assurance Processes*.

---

## LAMPIRAN
| Lampiran | Lokasi |
|---|---|
| A. Detail standar & standar yang ditolak | `docs/02-standar-acuan.md` |
| B. Desain kasus uji lengkap | `docs/04-desain-kasus-uji.md` |
| C. Log uji manual lengkap | `docs/05-hasil-uji-manual.md` |
| D. Kode suite otomatis | `tests/automated/saintp-suite.js` |
| E. Hasil otomatis (JSON) | `evidence/hasil-otomatis-2026-11-14.json` |
| F. Screenshot bukti | `evidence/screenshots/` |
| G. Laporan insiden lengkap | `docs/07-laporan-insiden.md` |
| H. Instrumen wawancara | `wawancara/` |
