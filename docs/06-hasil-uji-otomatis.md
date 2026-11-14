# 06 — Hasil Uji Otomatis

**Alat:** `tests/automated/saintp-suite.js`, suite keyword-driven (ISO/IEC/IEEE 29119-5:2024) yang berjalan di konsol browser memakai `fetch` + `DOMParser`. Suite ini hanya mengirim request GET, dengan jeda 800 ms antar-request.

**Kenapa bukan Playwright/Selenium dari server CI?** Pengujian dilakukan terhadap situs produksi pihak lain, sehingga suite dirancang agar setiap request setara dengan pengunjung biasa (cookie & lokasi browser asli, beban rendah). Suite yang sama bisa dibungkus Playwright (`page.evaluate`) bila nanti ada izin dan lingkungan staging.

**Eksekusi final:** 14 Nov 2026 12:18 WIB → `evidence/hasil-otomatis-2026-11-14.json`

| Ringkasan | Jumlah |
|---|---|
| Total kasus | 26 |
| Lulus | 20 |
| Gagal → defect terkonfirmasi | 6 (INC-03, 04, 05, 07 ×2, 09) |
| Gagal lain (tak terduga) | 0 |

| ID | Teknik | Deskripsi | Status | Aktual |
|---|---|---|---|---|
| AT-01 | EP valid | Beranda HTTP 200 & berjudul SAINTP | ✅ | 200, 801 ms |
| AT-02 | EP valid | /products menampilkan produk | ✅ | 12 tautan produk |
| AT-03 | EP valid | Cari "suede" relevan | ✅ | 6 hasil relevan |
| AT-04 | EP tidak cocok | Cari kata acak → 0 | ✅ | 0 hasil |
| AT-05 | EP | "SUEDE" = "suede" | ✅ | identik |
| AT-06.1/100/255/1000 | BVA | Panjang kata kunci, tanpa 5xx | ✅ ×4 | 200; 348–578 ms |
| AT-07 | EP | `<script>` tidak dipantulkan mentah | ✅ | ter-encode |
| AT-08 | EP valid | Kategori Outerwear konsisten | ✅ | 6 produk |
| AT-09 | EP invalid | Produk fiktif → 404 | ✅ | 404 |
| AT-10 | EP invalid | Kategori fiktif → 404 | ❌ INC-09 | 200 (soft-404) |
| AT-11 | EP valid | Detail produk lengkap | ✅ | lengkap |
| AT-13 | Grey-box | HSTS ≥ 1 tahun | ❌ INC-03 | `max-age=86400` |
| AT-14 | Grey-box | Anti-clickjacking | ❌ INC-04 | tanpa XFO / frame-ancestors |
| AT-15 | Grey-box | nosniff | ✅ | nosniff |
| AT-16 | Grey-box | Referrer & Permissions-Policy | ✅ | ada |
| AT-17 | Grey-box | Tanpa X-Powered-By | ❌ INC-05 | `Nuxt` |
| AT-18 | Statik | `lang` pada html | ✅ | `id` |
| AT-19 | Statik | Meta description | ✅ | ada |
| AT-20 | Statik | Tepat satu `<h1>` | ❌ INC-07 | 0 h1 |
| AT-21 | Statik | Semua gambar ber-alt | ❌ INC-07 | 4/11 tanpa alt |
| AT-22 | EP | robots.txt | ✅ | 200 |
| AT-23 | EP | sitemap.xml | ✅ | 200 |
| AT-24 | Performa | p95 HTML ≤ 2.000 ms (15 sampel) | ✅ | p50 333 ms, p95 1.173 ms |

*(ID AT-12 sengaja kosong: pengecekan "Diskontersedia" dipindah ke uji manual MT-BB-07, karena cacat itu hanya terlihat pada teks yang sudah dirender, bukan pada HTML mentah. Ini dicatat sebagai pelajaran: tes berbasis HTML server bisa memberi **false pass** pada aplikasi SSR+hydration.)*

## Cara menjalankan ulang
1. Buka https://www.saintpjkt.com/products di Chrome/Edge.
2. Tekan F12 → tab **Console**.
3. Tempel seluruh isi `tests/automated/saintp-suite.js`, lalu tekan Enter. Durasi ±1 menit.
4. Hasil tampil sebagai tabel. Salin JSON dengan `copy(JSON.stringify(window.__QA_RESULT__, null, 2))`, lalu simpan ke `evidence/`.

Hasil bisa berbeda bila situs berubah (stok, harga, header). Itu wajar untuk sistem produksi; catat tanggal setiap run.
