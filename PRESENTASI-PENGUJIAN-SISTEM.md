---
marp: true
theme: default
paginate: true
size: 16:9
header: 'Pengujian Sistem — saintpjkt.com'
footer: '(Nama — NIM) · 2026'
---

<!-- _class: lead -->
# Pengujian Sistem
## Website Toko Online SAINTP JAKARTA
### https://www.saintpjkt.com

Berbasis ISO/IEC/IEEE 29119 · ISO/IEC 25010:2023

*(Nama — NIM)*
*(Mata kuliah · Kampus)*

---

## Agenda
1. Latar belakang & tujuan
2. Objek uji & etika
3. Standar acuan (2022–2026)
4. Metodologi
5. Desain kasus uji
6. Hasil manual (black / grey / white-box)
7. Hasil otomatis
8. Temuan utama
9. Evaluasi ISO/IEC 25010
10. Kesimpulan & saran

---

## 1. Latar Belakang & Tujuan
- Toko online adalah saluran penjualan utama UMKM, dan kesalahan langsung berdampak pada pendapatan dan kepercayaan.
- **Tujuan:**
  - Menerapkan teknik uji ISO/IEC/IEEE 29119 pada sistem nyata
  - Menguji manual (3 kategori) + otomatis
  - Mendokumentasikan defect & rekomendasi
  - Menilai mutu dengan ISO/IEC 25010:2023

---

## 2. Objek Uji
| | |
|---|---|
| Situs | saintpjkt.com — brand pakaian **SAINTP JAKARTA** |
| Jenis | E-commerce: katalog, cari, filter, keranjang, checkout |
| Platform | SaaS **Plugo** · front-end **Nuxt** · CDN CloudFront |
| Skala | ±20 produk, 1 gudang, stok per ukuran 1 → **kecil–menengah** |
| Pembuat | Perusahaan (pemilik brand + platform Plugo) |

---

## 2. Etika Pengujian ⚖️
Sistem **produksi milik pihak lain**, tanpa izin tertulis:

| ✅ Dilakukan | ❌ Tidak dilakukan |
|---|---|
| Jelajah, cari, filter | Membuat pesanan |
| Keranjang (lalu dikosongkan) | Login / registrasi |
| Isi form checkout **tanpa kirim** | Probe API pihak ketiga |
| Baca header, cookie, kode JS publik | Uji beban, scanner, fuzzing |

➡️ 2 kasus dicatat **"tidak dieksekusi — butuh izin"**

---

## 3. Standar Acuan (2022–2026)
| Standar | Fungsi |
|---|---|
| **ISO/IEC/IEEE 29119-1:2022** | Konsep & teknik uji |
| **ISO/IEC/IEEE 29119-5:2024** | Otomasi keyword-driven |
| **ISO/IEC 25010:2023** | Model mutu (9 karakteristik) |
| **ISO/IEC 25040:2024** | Kerangka evaluasi mutu |
| **IEEE 1012-2024** | V&V, integrity level |
| **IEEE 730-2026** | Proses SQA |

❌ Ditolak: 29119-2/3/4 (terbit **2021**), IEEE 829-2008

---

## 4. Metodologi
```mermaid
flowchart LR
  A[Rencana<br/>risiko] --> B[Desain<br/>kasus uji] --> C[Uji manual<br/>3 kategori] --> D[Uji otomatis] --> E[Insiden] --> F[Evaluasi<br/>25010]
```
- **Integrity level 2** (IEEE 1012-2024)
- Prioritas risiko: **Keranjang & Checkout** → Katalog/Filter → Keamanan/Privasi
- Lingkungan: Chromium, 1280×720 & 375×812

---

## 4. Tiga Kategori Uji Manual + Otomatis
| Kategori | Cara |
|---|---|
| ⬛ **Black-box** | EP, BVA, decision table, state transition lewat UI |
| ▩ **Grey-box** | UI + amati header, cookie, request API, DOM |
| ⬜ **White-box** (terbatas) | Review kode JavaScript klien publik |
| 🤖 **Otomatis** | Suite keyword-driven 26 kasus di browser |

---

## 5. Desain Kasus Uji — Contoh
**Decision table — tombol keranjang**
| Ukuran | Stok | Diharapkan |
|---|---|---|
| ✗ | – | "Pilih ukuran" |
| ✓ | habis | Tidak bisa ditambah |
| ✓ | ada | Masuk keranjang |

**BVA — stok = 1:** 0 · **1** · 2 → uji "−" dan "+"
**BVA — filter harga:** produk tepat di **Rp 600.000**

---

## 6. Hasil Manual
| Kategori | Dieksekusi | Lulus | Temuan |
|---|---|---|---|
| Black-box | 17 | 9 | 7 |
| Grey-box | 5 | 0 | 4 |
| White-box | 5 | – | 4 |
| **Total** | **27** | **9** | **15** |

\+ 3 observasi/perlu diulang · 2 tidak dieksekusi (butuh izin)

---

## 7. Hasil Otomatis
`tests/automated/saintp-suite.js` — keyword-driven, hanya GET, jeda 800 ms

| Total | ✅ Lulus | ❌ Defect | ⚠️ Tak terduga |
|---|---|---|---|
| **26** | **20** | **6** | **0** |

- Pencarian EP/BVA, XSS, kategori, 404 ✅
- Performa: **p50 333 ms · p95 1.173 ms** ✅ (≤ 2.000 ms)
- Gagal: HSTS, clickjacking, X-Powered-By, h1, alt, soft-404

💡 *Pelajaran:* cek HTML mentah memberi **false pass** pada situs SSR + hydration

---

## 8. Temuan Utama (13 insiden)
| Severity | Jumlah |
|---|---|
| 🟠 Sedang | 4 |
| 🟡 Rendah | 8 |
| ⚪ Info | 1 |

---

## 8. 🟠 INC-08 — Pelacak Tanpa Persetujuan
- Kunjungan pertama, **tanpa banner cookie**
- Langsung dimuat: Google Analytics, **Facebook Pixel**, DoubleClick, **Microsoft Clarity** (perekam sesi)
- Cookie `_ga`, `_fbp`, `_clck`, … langsung aktif

➡️ Saran: banner persetujuan, pelacak dimuat **setelah** setuju
*(kesesuaian UU PDP 27/2022 perlu dikaji ahli hukum)*

---

## 8. 🟠 INC-01 — Keranjang Melebihi Stok
Stok tersisa **1** → klik **"+"**

| Diharapkan | Aktual |
|---|---|
| "+" nonaktif / pesan stok | Jumlah **2**, total **Rp 0**, Checkout nonaktif, **tanpa pesan** |

✅ Integritas aman (checkout terkunci), ❌ pengguna bingung

📷 `evidence/screenshots/INC-01_jumlah-melebihi-stok-total-Rp0.jpg`

---

## 8. 🟠 INC-04 & INC-11
**INC-04 Clickjacking**
- CSP hanya `object-src 'none'; base-uri 'self'`
- Tanpa `X-Frame-Options` / `frame-ancestors` → halaman checkout bisa di-iframe

**INC-11 Aksesibilitas**
- Pilihan ukuran = `<div>` → **tidak bisa dipilih keyboard** (WCAG 2.1.1)
- Tombol −/+ & input checkout tanpa nama/label

---

## 8. 🟡 INC-02 — Filter Harga (Black → Grey → White)
1. **Black-box:** Harrington Jacket $32.90 muncul di **dua** rentang
2. **Grey-box:** request API
   `minPrice=520000&maxPrice=600000`
   `minPrice=600000&maxPrice=680000`
3. **White-box:** kode klien meneruskan batas bersama; API inklusif dua sisi

➡️ Saran: rentang setengah terbuka `min ≤ x < max`

---

## 8. Temuan Lain 🟡
- **INC-10** Bahasa & mata uang campur: "Notify Me", "stock", USD ↔ Rp
- **INC-06** "1 Diskon**tersedia**"
- **INC-12** No. HP menerima `abc`
- **INC-09** Kategori fiktif → HTTP 200 (soft-404)
- **INC-03** HSTS 1 hari · **INC-07** tanpa h1, 4/11 gambar tanpa alt
- **INC-13** Hydration mismatch

✅ **Positif:** XSS tertangani, 404 produk benar, seluler responsif, batas alamat 250

---

## 9. Evaluasi ISO/IEC 25010:2023
| Karakteristik | Penilaian |
|---|---|
| Functional suitability | 🟢 Cukup baik |
| Performance efficiency | 🟢 Baik |
| Compatibility | 🟢 Baik (Chromium) |
| Security | 🟡 Cukup |
| Interaction capability | 🟡 Cukup |
| Reliability | 🟡 Cukup |
| Privasi | 🔴 Perlu perbaikan |

---

## 10. Kesimpulan
1. Pengujian berbasis ISO 29119 **bisa dilakukan secara etis** pada sistem produksi.
2. **13 insiden** ditemukan; 4 berprioritas sedang.
3. Website **layak dipakai** untuk skala kecil–menengah; perbaikan utama ada di **privasi, keamanan header, keranjang, dan aksesibilitas**.

---

## 10. Saran
| # | Rekomendasi |
|---|---|
| 1 | Banner persetujuan cookie |
| 2 | `frame-ancestors 'self'`, HSTS 1 tahun |
| 3 | Batasi "+" sesuai stok + pesan |
| 4 | Perbaikan aksesibilitas |
| 5 | Rentang filter setengah terbuka |
| 6 | Satukan bahasa & mata uang |

**Pengujian berikutnya:** izin pemilik/staging, multi-browser, CI dengan Playwright

---

## Wawancara Praktisi QA
*(Isi setelah wawancara nyata — narasumber ≥ 3 tahun pengalaman)*

- Narasumber: Agus Budiman (QA Enginer, 6 tahun)
- Validasi metode: Expert Judgment
- Kritik/saran: keritiknya, Pengujian sudah cukup baik, tetapi ruang lingkup belum jelas, dokumentasi bug belum lengkap, dan struktur otomasi masih perlu dikembangkan. Penilaian severity juga perlu mempertimbangkan dampak terhadap pengguna. Sarannya, Perjelas scope dan out of scope, lengkapi bug report, serta prioritaskan otomasi pada fitur kritis dan pengujian berulang. Perkuat fundamental QA melalui praktik langsung dan biasakan melihat aplikasi dari sudut pandang pengguna.

---

<!-- _class: lead -->
# Terima Kasih
### Tanya Jawab

Repositori: `github.com/<username>/qa-saintp`

**Referensi utama:** ISO/IEC/IEEE 29119-1:2022 · 29119-5:2024 · ISO/IEC 25010:2023 · 25040:2024 · IEEE 1012-2024 · IEEE 730-2026 · Kurniasari & Rochimah (IJEECS, 2025) · Ismiati dkk. (JUTIF, 2024) · Banjarnahor & Istiyowati (J. RESTI, 2022)
