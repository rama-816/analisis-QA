# 02 — Standar Acuan Testing & QA (terbit 2022–2026)

Syarat tugas: hanya dokumentasi ISO/IEEE yang terbit **2022–2026**. Tabel di bawah memuat standar yang dipakai beserta tanggal terbitnya yang sudah diverifikasi di katalog resmi.

## 2.1 Standar yang DIPAKAI

| Standar | Judul | Terbit | Dipakai untuk |
|---|---|---|---|
| **ISO/IEC/IEEE 29119-1:2022** | Software testing — Part 1: General concepts (Edisi 2) | 2022-01 (IEC webstore: 2022-02-04) | Kerangka konsep: test item, teknik berbasis spesifikasi / struktur / pengalaman, uji statis vs dinamis, model proses uji, peran penguji. |
| **ISO/IEC/IEEE 29119-5:2024** | Software testing — Part 5: Keyword-driven testing (Edisi 2) | 2024-12 | Arsitektur suite otomatis: keyword teknis (`openPage`, `assert`) dan keyword bisnis (`searchProducts`, `productNames`) di `tests/automated/saintp-suite.js`. |
| **ISO/IEC 25010:2023** | SQuaRE — Product quality model (Edisi 2) | 2023-11 | Model mutu dengan 9 karakteristik sebagai dasar tujuan uji dan pemetaan hasil (functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility, safety). |
| **ISO/IEC 25040:2024** | SQuaRE — Quality evaluation framework (Edisi 2) | 2024-09 | Kerangka proses evaluasi mutu produk untuk bab Test Completion / Evaluasi (`docs/08`). |
| **IEEE Std 1012-2024** | System, Software, and Hardware Verification and Validation | Disetujui 2024-11-12, terbit 2025-08-22 | Penentuan *integrity level* dan pemilihan tugas V&V (analisis kode klien, uji sistem, uji regresi). |
| **IEEE Std 730-2026** | Software Quality Assurance Processes | Disetujui 2026-02-12, terbit 2026-08-21 | Kerangka aktivitas QA: perencanaan QA, bukti objektif (evidence), pelacakan ketidaksesuaian (incident). |

## 2.2 Standar yang TIDAK dipakai karena di luar rentang tahun

| Standar | Terbit | Alasan |
|---|---|---|
| ISO/IEC/IEEE 29119-2:2021 (Test processes) | 2021-10 | Di luar 2022–2026. |
| ISO/IEC/IEEE 29119-3:2021 (Test documentation) | 2021-10 | Di luar 2022–2026. Struktur dokumen laporan ini tetap mengikuti *konsep* dokumentasi di 29119-1:2022 dan *content requirement* QA di IEEE 730-2026. |
| ISO/IEC/IEEE 29119-4:2021 (Test techniques) | 2021-10 | Di luar 2022–2026. Teknik EP, BVA, decision table, dan state transition dirujuk lewat 29119-1:2022 (kategori teknik) dan jurnal SINTA (`docs/09`). |
| IEEE 829-2008 | 2008 | Sudah usang dan digantikan seri 29119. |
| ISO/IEC 25010:2011 | 2011 | Digantikan edisi 2023. |

> **Catatan kejujuran akademik.** Naskah lengkap standar ISO/IEEE berbayar. Laporan ini merujuk pada abstrak, ruang lingkup, dan daftar isi resmi yang dipublikasikan katalog ISO/IEC/IEEE (lihat Sumber). Untuk sitasi pasal demi pasal, akses naskah lengkap lewat IEEE Xplore atau ISO OBP melalui langganan perpustakaan kampus.

## 2.3 Pemetaan standar → aktivitas di repositori ini

| Aktivitas | Standar | Artefak |
|---|---|---|
| Perencanaan uji & QA | 29119-1:2022, IEEE 730-2026, IEEE 1012-2024 | `docs/03-rencana-uji.md` |
| Desain kasus uji | 29119-1:2022 (kategori teknik), 25010:2023 (tujuan mutu) | `docs/04-desain-kasus-uji.md` |
| Otomasi keyword-driven | 29119-5:2024 | `tests/automated/saintp-suite.js` |
| Eksekusi & bukti | IEEE 730-2026 (objective evidence) | `docs/05`, `docs/06`, `evidence/` |
| Pelaporan insiden | 29119-1:2022 (incident), IEEE 730-2026 (non-conformance) | `docs/07-laporan-insiden.md` |
| Evaluasi mutu & penutupan | 25040:2024, 25010:2023 | `docs/08-kesimpulan-evaluasi.md` |

## Sumber
- ISO/IEC/IEEE 29119-1:2022 — IEC Webstore: https://webstore.iec.ch/publication/74072 ; daftar isi: https://www.vde-verlag.de/iec-normen/preview-pdf/info_isoiecieee29119-1{ed2.0}en.pdf
- ISO/IEC/IEEE 29119-5:2024 — ISO: https://www.iso.org/standard/87233.html
- ISO/IEC 25010:2023 — ISO: https://www.iso.org/standard/78176.html
- ISO/IEC 25040:2024 — ISO: https://www.iso.org/standard/83467.html
- IEEE 1012-2024 — tanggal persetujuan/terbit: https://standards.ieee.org/ieee/8802-3/7324/ ; https://webstore.ansi.org/standards/ieee/ieee10122024
- IEEE 730-2026 — IEEE SA: https://standards.ieee.org/ieee/730/10854/
- Status 29119-2/3/4 edisi 2021: https://www.evs.ee/en/iso-iec-ieee-29119-1-2022
