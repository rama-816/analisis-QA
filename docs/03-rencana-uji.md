# 03 — Rencana Uji & QA

Acuan: ISO/IEC/IEEE 29119-1:2022, IEEE 730-2026, IEEE 1012-2024, ISO/IEC 25010:2023.

## 3.1 Identitas
| | |
|---|---|
| Test item | https://www.saintpjkt.com (versi produksi, 14 Nov 2026; bundel `hotfix-relea.8f100f7`) |
| Penyusun / penguji | *(isi nama & NIM)* |

## 3.2 Strategi berbasis risiko
| Fitur | Dampak | Kemungkinan | Prioritas | Pendekatan |
|---|---|---|---|---|
| F04 Keranjang | Tinggi (transaksi) | Sedang | 1 | Black-box BVA/state transition, grey-box |
| F05 Checkout | Tinggi (data pribadi) | Sedang | 1 | Black-box EP/BVA (tanpa kirim) |
| F02 Katalog/filter/cari | Tinggi (konversi) | Sedang | 2 | EP, BVA, otomatis |
| F03 Detail produk | Sedang | Sedang | 2 | Decision table ukuran/stok |
| F07 Keamanan/privasi/SEO/a11y/performa | Sedang | Sedang | 3 | Grey-box otomatis, review kode klien |
| F01, F06 | Rendah | Rendah | 4 | Eksplorasi |

**Integrity level (IEEE 1012-2024):** level 2 (penilaian penguji). Kegagalan berdampak finansial terbatas dan tidak menyangkut keselamatan.

## 3.3 Kategori uji
**Manual (3 kategori)**
1. **Black-box**: skrip uji + eksplorasi lewat browser (EP, BVA, decision table, state transition).
2. **Grey-box**: aksi di UI sambil mengamati header HTTP, cookie, console, request ke API, dan local storage.
3. **White-box (terbatas sisi klien)**: membaca bundel JavaScript publik untuk menelusuri logika filter, string terjemahan, dan teks fallback.

**Otomatis:** `tests/automated/saintp-suite.js`, suite keyword-driven (29119-5:2024) yang dijalankan di konsol browser. Isinya 26 kasus: EP/BVA pencarian, kategori, 404, header keamanan, SEO/aksesibilitas statik, dan performa ringan.

## 3.4 Lingkungan
| Komponen | Nilai |
|---|---|
| Browser | Chromium (browser bawaan aplikasi Claude desktop), viewport desktop 1280×720 & seluler 375×812 |
| Lokasi jaringan terdeteksi situs | India (situs menampilkan USD). Ini memengaruhi temuan mata uang. |
| Data | Data produksi apa adanya; keranjang dikosongkan kembali setelah uji |

## 3.5 Kriteria keluar
- Semua kasus prioritas 1–2 yang **aman** dieksekusi; kasus berisiko didokumentasikan sebagai "tidak dieksekusi" beserta alasannya.
- Suite otomatis dijalankan tuntas tanpa *gagal lain* (kegagalan di luar defect yang sudah tercatat).
- p95 waktu respons HTML ≤ 2.000 ms (5 halaman × 3 sampel).
- Setiap insiden punya langkah reproduksi, bukti, severity, dan karakteristik ISO/IEC 25010:2023.

## 3.6 Kriteria lulus/gagal
Lulus bila hasil aktual = hasil yang diharapkan. Kasus otomatis bertanda `expectFail` menyatakan perilaku yang diharapkan; status "GAGAL (defect INC-xx)" berarti defect terkonfirmasi.
