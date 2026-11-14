# 04 — Desain Kasus Uji

Kategori teknik mengikuti ISO/IEC/IEEE 29119-1:2022: berbasis spesifikasi (black-box), berbasis struktur (white-box), dan berbasis pengalaman (eksplorasi). Kolom Mode: **M** = manual, **A** = otomatis.

## 4.1 Black-box

### F02 Pencarian — Equivalence Partitioning + BVA
| ID | Kelas / batas | Input | Hasil yang diharapkan | Mode |
|---|---|---|---|---|
| AT-03 | EP valid | `suede` | ≥1 hasil, semua relevan | A |
| AT-04 | EP tidak cocok | `zzqxnotfound123` | 0 hasil | A |
| AT-05 | EP huruf besar | `SUEDE` | Sama dengan `suede` | A |
| AT-06.x | BVA panjang | 1, 100, 255, 1000 karakter | Tidak ada error 5xx | A |
| AT-07 | EP karakter khusus | `<script>alert(1)</script>` | Tidak dipantulkan mentah | A |
| MT-BB-04 | EP valid (UI) | Ketik `suede` di panel cari + Enter | URL `?search=suede`, 6 hasil | M |

### F02 Filter harga — BVA
Rentang yang ditampilkan (USD): `< 24.68`, `24.68–28.52`, `28.52–32.90`, `32.90 +`. Di API dalam Rupiah: `minPrice=520000&maxPrice=600000` dan `minPrice=600000&maxPrice=680000`.

| ID | Nilai batas | Produk uji | Diharapkan | Mode |
|---|---|---|---|---|
| MT-BB-03a | tepat batas atas rentang 3 | Harrington Jacket (Black), $32.90 / Rp 600.000 | Muncul di **tepat satu** rentang | M |
| MT-BB-03b | tepat batas bawah rentang 4 | sama | (sama) | M |

### F03 Detail produk — Decision Table (tombol keranjang)
| Aturan | Ukuran dipilih? | Stok ukuran | Hasil yang diharapkan | Test |
|---|---|---|---|---|
| R1 | Tidak | – | Pesan "Silakan pilih size" | MT-BB-05a |
| R2 | Ya | Habis (M) | Tombol "Beritahu saya" / tidak bisa ditambah | MT-BB-05b |
| R3 | Ya | Ada (S) | Masuk keranjang; badge +1 | MT-BB-05c |

### F04 Keranjang — BVA jumlah & State Transition
Stok ukuran S = 1 → batas bawah 1, batas atas 1.

| ID | Aksi | Nilai | Diharapkan | Mode |
|---|---|---|---|---|
| MT-BB-08 | "+" | 1 → 2 (batas+1) | Tombol "+" nonaktif atau pesan "melebihi stok" | M |
| MT-BB-09 | "−" | 2 → 1 | Item aktif kembali, total Rp 680.000 | M |
| MT-BB-10 | "−" | 1 → 0 (batas−1) | Tetap 1 (hapus hanya lewat tombol Hapus) | M |
| MT-BB-11 | Hapus | – | Keranjang kosong | M |

```mermaid
stateDiagram-v2
  [*] --> Kosong
  Kosong --> BerisiValid: tambah item (R3)
  BerisiValid --> MelebihiStok: + melewati stok
  MelebihiStok --> BerisiValid: −
  BerisiValid --> Checkout: klik Checkout
  MelebihiStok --> MelebihiStok: Checkout nonaktif
  BerisiValid --> Kosong: Hapus
```

### F05 Checkout — EP/BVA (tanpa mengirim)
| ID | Field | Input | Diharapkan | Mode |
|---|---|---|---|---|
| MT-BB-13 | Detail alamat (maks 250) | ketik 251 karakter | Terhenti di 250, penghitung "250 / 250" | M |
| MT-BB-14 | No. HP | `abc` | Ditolak/dicegah (hanya angka) | M |
| MT-BB-14b | E-mail | `bukan-email` | Peringatan format | M |
| TC-BB-15 | Kirim form kosong | klik "Order Sekarang" | Pesan wajib isi | **Tidak dieksekusi** (berisiko membuat pesanan; butuh izin) |

### F01/F06/F07 lainnya
| ID | Uji | Diharapkan | Mode |
|---|---|---|---|
| MT-BB-01 | Pop-up negara | Bisa ditutup / ganti negara | M |
| MT-BB-02 | Konsistensi mata uang katalog ↔ keranjang | Sama di semua halaman | M |
| MT-BB-07 | Review teks halaman produk | Ejaan/spasi benar, satu bahasa | M |
| MT-BB-12 | Tampilan 375 px | Tanpa scroll horizontal | M |
| MT-BB-16 | /orders tanpa login | Halaman akun, "Tidak ada pesanan" | M |
| AT-08/09/10 | Kategori valid / produk & kategori fiktif | Konsisten / HTTP 404 | A |

## 4.2 Grey-box
| ID | Pengetahuan internal | Verifikasi | Mode |
|---|---|---|---|
| AT-13..17 | Header respons HTTP | HSTS ≥ 1 tahun, anti-clickjacking, nosniff, kebijakan referrer/permission, tanpa X-Powered-By | A |
| MT-GB-01 | `performance` resource & `document.cookie` | Pelacak pihak ketiga tidak dimuat sebelum persetujuan | M |
| MT-GB-02 | Request XHR filter ke `api.plugo.world` | Parameter `minPrice/maxPrice` saat filter diklik | M |
| MT-GB-03 | Console browser | Tanpa error JavaScript | M |
| MT-GB-04 | Aksesibilitas DOM (role, label, nama tombol) | Elemen interaktif punya nama & bisa difokus keyboard | M |
| TC-GB-08 | API publik dengan nilai batas (min>max, negatif, non-numerik) | – | **Tidak dieksekusi** (butuh izin pemilik platform) |

## 4.3 White-box terbatas (kode klien publik)
| ID | Objek | Teknik | Mode |
|---|---|---|---|
| MT-WB-01 | Komponen daftar produk: pembentukan query `minPrice/maxPrice` | Review kode (alur data filter) | M |
| MT-WB-02 | Komponen tombol stok habis: `notifyMeCustomText \|\| 'Notify Me'` | Review cabang fallback | M |
| MT-WB-03 | Kamus terjemahan bahasa Indonesia | Review string (`Hanya tersisa {{value}} stock.`) | M |
| MT-WB-04 | Pemilihan ukuran pada DOM (div tanpa role/tabindex) | Review semantik HTML | M |
| MT-WB-05 | Ukuran bundel JS (100 file, ±1,8 MB) | Analisis statik | M |

## 4.4 Matriks keterlacakan (ISO/IEC 25010:2023)
| Karakteristik | Kasus uji |
|---|---|
| Functional suitability | AT-01..11, MT-BB-01..16, MT-WB-01 |
| Security | AT-07, AT-13..17 |
| Interaction capability (termasuk aksesibilitas) | AT-18..21, MT-BB-07/12, MT-GB-04, MT-WB-02..04 |
| Performance efficiency | AT-24, MT-WB-05 |
| Compatibility | MT-BB-12 (viewport seluler) |
| (Privasi — Security: confidentiality) | MT-GB-01 |
