# Pengujian & QA Website SaintP Jakarta (saintpjkt.com) Metode Black Box Testing Berdasarkan Standar ISO/IEC 25010:2023

Laporan pengujian perangkat lunak terhadap **https://www.saintpjkt.com**, toko online brand pakaian SAINTP JAKARTA (platform Plugo, front-end Nuxt). Pengujian mencakup uji **manual** (black-box, grey-box, white-box terbatas kode klien) dan **otomatis** (suite keyword-driven di browser). Acuannya adalah standar ISO/IEC/IEEE terbitan 2022–2026 dan jurnal SINTA 1–3.

> ⚠️ Situs ini sistem produksi milik pihak lain. Semua uji bersifat **non-destruktif**: tanpa pesanan, login, probe API, atau uji beban. Lihat `docs/01-objek-uji.md` §1.3.

## Ringkasan hasil (14 Nov 2026)
| | Jumlah | Hasil |
|---|---|---|
| Uji manual | 27 | 9 lulus · 15 temuan · 3 observasi/perlu ulang · 2 tidak dieksekusi (butuh izin) |
| Uji otomatis | 26 | 20 lulus · 6 defect terkonfirmasi · 0 gagal tak terduga |
| Performa (15 sampel) | p50 333 ms · p95 1.173 ms | Lulus (≤ 2.000 ms) |
| **Insiden** | **13** | 4 Sedang · 8 Rendah · 1 Info |

Temuan utama:
1. **Pelacak & cookie iklan aktif tanpa persetujuan** (Facebook Pixel, Google, Microsoft Clarity).
2. **Jumlah di keranjang bisa melebihi stok tanpa pesan** (total menjadi Rp 0).
3. **Tidak ada perlindungan clickjacking.**
4. **Elemen penting tidak aksesibel** (pilihan ukuran tidak bisa dipilih lewat keyboard).

## Isi repositori
```
qa-saintp/
├── README.md
├── docs/
│   ├── 01-objek-uji.md                 ← pemilihan situs, skala bisnis/pengunjung, etika & batasan
│   ├── 02-standar-acuan.md             ← ISO/IEEE 2022–2026 (+ yang ditolak karena 2021)
│   ├── 03-rencana-uji.md               ← rencana uji & QA berbasis risiko
│   ├── 04-desain-kasus-uji.md          ← EP, BVA, decision table, state transition, grey/white-box
│   ├── 05-hasil-uji-manual.md          ← manual 3 kategori
│   ├── 06-hasil-uji-otomatis.md        ← suite otomatis + cara menjalankan
│   ├── 07-laporan-insiden.md           ← 13 insiden + observasi
│   ├── 08-kesimpulan-evaluasi.md       ← evaluasi ISO/IEC 25010/25040 & rekomendasi
│   └── 09-justifikasi-metode-jurnal.md ← alasan metode + jurnal SINTA 1–3
├── tests/automated/saintp-suite.js     ← suite otomatis (tempel di Console browser)
├── evidence/                           ← hasil JSON + screenshot (JPG, ±300 KB total)
└── wawancara/                          ← panduan, consent, template transkrip & ringkasan
```

## Menjalankan uji otomatis
Buka https://www.saintpjkt.com/products → F12 → Console → tempel isi `tests/automated/saintp-suite.js` → Enter. Detailnya di `docs/06`.

## Yang masih harus dikerjakan mahasiswa
1. **Wawancara QA ≥ 3 tahun pengalaman** (online/offline). Isi `wawancara/03-…` dan `04-…`, dan jangan mengarang jawaban.
2. **Ulangi uji manual** di `docs/05` sendiri, lalu isi kolom *Dieksekusi oleh / Tanggal*. Ulangi juga MT-BB-01 (pop-up negara).
3. (Opsional, sangat disarankan) **Minta izin tertulis ke SaintP** bila ingin menguji checkout/login/API (TC-BB-15, TC-GB-08).
4. Isi nama/NIM di `docs/03` §3.1.

## Lisensi
Dokumen: CC BY 4.0. Kode uji: MIT. Merek & konten situs milik SAINTP JAKARTA; screenshot dipakai terbatas untuk tujuan pendidikan.
