# 08 — Kesimpulan & Evaluasi Mutu (ISO/IEC 25040:2024 · ISO/IEC 25010:2023)

## 8.1 Ringkasan eksekusi
| Jenis | Dieksekusi | Lulus | Gagal → defect | Lain |
|---|---|---|---|---|
| Manual black-box | 17 | 9 | 7 | 1 perlu diulang; 1 tidak dieksekusi |
| Manual grey-box | 5 | 0 | 4 | 1 observasi; 1 tidak dieksekusi |
| Manual white-box (kode klien) | 5 | – | 4 | 1 observasi |
| Otomatis (suite browser) | 26 | 20 | 6 | 0 gagal tak terduga |

**Insiden unik: 13** (Sedang 4 · Rendah 8 · Info 1) + 4 observasi.

## 8.2 Evaluasi per karakteristik
| Karakteristik | Ukuran | Hasil | Penilaian |
|---|---|---|---|
| Functional suitability | Kasus fungsional lulus / dieksekusi | Pencarian, kategori, keranjang, dan validasi ukuran bekerja. Cacat pada batas stok (INC-01), filter harga (INC-02), soft-404 (INC-09), dan validasi HP (INC-12). | **Cukup baik** |
| Performance efficiency | p50/p95 HTML, 15 sampel | p50 333 ms, p95 1.173 ms; bundel JS ±1,8 MB | **Baik** (dengan catatan OBS-02/03) |
| Security | Header & refleksi input | 3 dari 6 kontrol lulus (XSS, nosniff, kebijakan referrer/permission); gagal: HSTS pendek, clickjacking, X-Powered-By | **Cukup** |
| Privasi (confidentiality) | Pelacak sebelum persetujuan | 9 domain pelacak + 5 cookie tanpa persetujuan | **Perlu perbaikan** |
| Interaction capability | Aksesibilitas, konsistensi bahasa, responsif | Responsif 375 px ✅; aksesibilitas & konsistensi bahasa/mata uang ✗ | **Cukup** |
| Reliability | Error console | Hydration mismatch | **Cukup** |
| Compatibility | Viewport seluler | Lulus (hanya Chromium) | **Baik**, cakupan terbatas |

## 8.3 Kesimpulan
SaintP Jakarta **layak dipakai** sebagai toko online skala kecil–menengah. Alur belanja utama (cari → pilih ukuran → keranjang → checkout) berfungsi, dan kontrol di sisi server mencegah checkout berlebih. Prioritas perbaikan:

| No | Rekomendasi | Insiden |
|---|---|---|
| R-01 | Banner persetujuan cookie & muat pelacak setelah setuju | INC-08 |
| R-02 | Header `frame-ancestors 'self'`, HSTS 1 tahun, hapus X-Powered-By | INC-03/04/05 |
| R-03 | Batasi tombol "+" sesuai stok dan tampilkan pesan | INC-01 |
| R-04 | Perbaiki aksesibilitas (role radio untuk ukuran, label input, nama tombol, alt, h1) | INC-07, INC-11 |
| R-05 | Rentang filter setengah terbuka | INC-02 |
| R-06 | Satukan bahasa & mata uang (isi teks kustom "Beritahu Saya"; tampilkan mata uang yang sama sampai checkout) | INC-06, INC-10 |
| R-07 | Validasi HP numerik, `type="email"`, `autocomplete` | INC-12 |
| R-08 | Status 404 untuk kategori tidak ada; perbaiki hydration mismatch | INC-09, INC-13 |

## 8.4 Keterbatasan
- Tanpa izin pemilik, checkout, login, registrasi, dan uji API tidak dieksekusi (lihat `docs/01` §1.3).
- White-box hanya pada kode klien; logika server Plugo tidak terlihat.
- Satu browser (Chromium) dan satu lokasi jaringan (terdeteksi India/USD); hasil untuk pengunjung Indonesia (IDR) bisa berbeda.
- Situs produksi bisa berubah sewaktu-waktu; hasil berlaku untuk 14 Nov 2026.
