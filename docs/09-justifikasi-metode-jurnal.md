# 09 — Alasan Pemilihan Metode & Rujukan Jurnal (SINTA 1–3)

## 9.1 Jurnal yang dirujuk (status SINTA terverifikasi)
| # | Artikel | Jurnal | Peringkat SINTA | Bukti peringkat |
|---|---|---|---|---|
| J1 | D. T. Kurniasari & S. Rochimah, "An evaluation model of website testing framework based on ISO 25010 performance efficiency," vol. 37, no. 2, pp. 1130–1139, Feb. 2025. doi: [10.11591/ijeecs.v37.i2.pp1130-1139](https://doi.org/10.11591/ijeecs.v37.i2.pp1130-1139) | *Indonesian Journal of Electrical Engineering and Computer Science* (IJEECS) — jurnal internasional berbahasa Inggris | **SINTA 1** (Peringkat 1, SK No. 169/E/KPT/2024) | https://ijeecs.iaescore.com/index.php/IJEECS |
| J2 | S. Ismiati, F. P. Aditiawan, & A. L. Nurlaili, "Black Box Testing with the Equivalence Partitioning and Cause Effect Graph Method in Archive Information System," vol. 5, no. 4, pp. 981–990, Agu. 2024. doi: [10.52436/1.jutif.2024.5.4.1944](https://doi.org/10.52436/1.jutif.2024.5.4.1944) | *Jurnal Teknik Informatika* (JUTIF), Universitas Jenderal Soedirman — artikel berbahasa Inggris | **SINTA 2** (Vol 4 No 3/2023 s.d. Vol 9) | https://jutif.if.unsoed.ac.id |
| J3 | M. T. Banjarnahor & L. S. Istiyowati, "Smoke Automation and Regression Testing on a peer-to-peer lending Website with the Data-Driven Testing Method," vol. 6, no. 4, pp. 684–691, Agu. 2022. doi: [10.29207/resti.v6i4.4220](https://doi.org/10.29207/resti.v6i4.4220) | *Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)* — artikel berbahasa Inggris | **SINTA 2** (Vol 5 No 2/2021 s.d. Vol 10 No 1/2026) | Header artikel RESTI 2025 |

**Kandidat yang ditolak karena di bawah SINTA 3:** Techno Nusa Mandiri (SINTA 4), CESS Unimed (SINTA 4), SMATIKA (SINTA 4), KONSTELASI UAJY (SINTA 4), JEECS Ubhara (SINTA 4).

> ⚠️ **Celah yang harus kamu tutup:** belum ditemukan artikel 2022–2026 tentang **white-box basis path** di jurnal SINTA 1–3 yang statusnya bisa diverifikasi; semua kandidat yang ditemukan berperingkat SINTA 4. Cari di https://sinta.kemdiktisaintek.go.id (filter Peringkat S1–S3, kata kunci "basis path" / "white box") atau Garuda, lalu tambahkan sebagai **J4**. Untuk proyek ini white-box hanya terbatas pada kode klien, jadi rujukan utamanya ISO/IEC/IEEE 29119-1:2022 dan IEEE 1012-2024.

## 9.2 Alasan pemilihan setiap metode
| Metode | Alasan | Dasar |
|---|---|---|
| **Tiga kategori: white-, black-, grey-box** | J2 menyebut ketiganya sebagai metode pengujian sistem yang umum. Pada situs SaaS tertutup, black-box memeriksa perilaku yang dialami pembeli, grey-box memanfaatkan pengetahuan parsial (header, request API, cookie, DOM), dan white-box dibatasi pada kode klien publik untuk menemukan akar masalah. | J2; 29119-1:2022 |
| **Equivalence Partitioning** (pencarian, field checkout) | J2 memakai EP untuk mengelompokkan input valid/invalid secara efisien. Kata kunci cocok/tidak cocok/huruf besar dan isian HP/e-mail valid/invalid adalah kelas ekuivalen yang jelas. | J2 |
| **Decision table** (tombol keranjang: ukuran × stok) | J2 memadukan EP dengan *cause–effect graph*, yang memetakan kombinasi sebab ke akibat dan lazim dituangkan sebagai decision table. Aturan R1–R3 (tanpa ukuran / ukuran habis / ukuran tersedia) adalah bentuk tersebut. | J2 |
| **Boundary Value Analysis** (jumlah vs stok, batas harga filter, panjang alamat & kata kunci) | Cacat cenderung muncul tepat di batas. Terbukti: batas stok (INC-01) dan batas harga Rp 600.000 (INC-02). | 29119-1:2022 |
| **State transition** (keranjang) | Keranjang berpindah status (kosong → valid → melebihi stok → valid → kosong) yang harus konsisten dengan tombol Checkout. | 29119-1:2022 |
| **Otomasi regresi non-destruktif** | J3 menunjukkan skrip smoke/regresi otomatis menjaga fitur inti tetap berfungsi saat ada perubahan. Situs produksi sering berubah (stok, harga, rilis `hotfix`), sehingga suite yang bisa dijalankan ulang kapan saja berguna. | J3 |
| **Data-driven & keyword-driven** | Data uji dipisah (panjang kata kunci 1/100/255/1000) dan langkah dirangkai dari keyword (`openPage`, `searchProducts`), sesuai 29119-5:2024 dan pendekatan data-driven J3. | J3; 29119-5:2024 |
| **Uji performa berbasis ISO/IEC 25010** | J1 menjadikan *performance efficiency* ISO 25010 dasar evaluasi alat dan situs web. Di sini dipakai ukuran *time behaviour* (p50/p95) dengan kriteria lulus eksplisit, pada beban sangat rendah agar etis untuk situs produksi. | J1; 25010:2023 |
| **Suite di browser, bukan Selenium/Katalon** | J1 dan J3 memakai framework berbasis Selenium/Katalon. Untuk situs produksi tanpa izin, suite dijalankan di browser pengunjung agar request identik dengan kunjungan biasa. Bila ada staging dan izin, suite yang sama dapat dibungkus Playwright/Selenium. | J1, J3 |

## 9.3 Format sitasi IEEE (siap salin)
```
[1] D. T. Kurniasari and S. Rochimah, "An evaluation model of website testing framework based on ISO 25010 performance efficiency," Indones. J. Electr. Eng. Comput. Sci., vol. 37, no. 2, pp. 1130–1139, Feb. 2025, doi: 10.11591/ijeecs.v37.i2.pp1130-1139.
[2] S. Ismiati, F. P. Aditiawan, and A. L. Nurlaili, "Black box testing with the equivalence partitioning and cause effect graph method in archive information system," J. Tek. Inform. (JUTIF), vol. 5, no. 4, pp. 981–990, Aug. 2024, doi: 10.52436/1.jutif.2024.5.4.1944.
[3] M. T. Banjarnahor and L. S. Istiyowati, "Smoke automation and regression testing on a peer-to-peer lending website with the data-driven testing method," J. RESTI (Rekayasa Sist. Teknol. Inf.), vol. 6, no. 4, pp. 684–691, Aug. 2022, doi: 10.29207/resti.v6i4.4220.
[4] ISO/IEC/IEEE 29119-1:2022, Software and systems engineering — Software testing — Part 1: General concepts.
[5] ISO/IEC/IEEE 29119-5:2024, Software and systems engineering — Software testing — Part 5: Keyword-driven testing.
[6] ISO/IEC 25010:2023, Systems and software engineering — SQuaRE — Product quality model.
[7] ISO/IEC 25040:2024, Systems and software engineering — SQuaRE — Quality evaluation framework.
[8] IEEE Std 1012-2024, IEEE Standard for System, Software, and Hardware Verification and Validation.
[9] IEEE Std 730-2026, IEEE Standard for Software Quality Assurance Processes.
```

## Sumber verifikasi
- IJEECS — akreditasi Peringkat 1: https://ijeecs.iaescore.com/index.php/IJEECS ; artikel: https://ijeecs.iaescore.com/index.php/IJEECS/article/download/39488/18954
- JUTIF — SINTA 2: https://jutif.if.unsoed.ac.id ; artikel: https://jutif.if.unsoed.ac.id/index.php/jurnal/article/view/1944
- Jurnal RESTI — SINTA 2 (masa berlaku s.d. Vol 10 No 1/2026): https://repository.ubaya.ac.id/48445/1/1.%20Sentiment%20Analysis%20of%20ChatGPT%20on%20Indonesian%20Text%20using%20Hybrid%20CNN%20and%20Bi-LSTM.pdf ; artikel: https://doaj.org/article/5fc32536e3524eac99ad0df8f96c6853
- Kandidat SINTA 4 yang ditolak: https://ejournal.nusamandiri.ac.id/index.php/techno/announcement ; https://jurnal.unimed.ac.id/2012/index.php/cess/announcement ; https://ojs.uajy.ac.id/index.php/konstelasi/article/view/8287
