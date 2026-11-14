# Panduan Wawancara Profesional QA / Software Tester (≥ 3 tahun pengalaman)

> Wawancara **harus dilakukan sendiri** oleh mahasiswa dengan narasumber nyata. Folder ini hanya berisi panduan, instrumen, dan template. **Jangan** mengisi transkrip dengan jawaban karangan. Itu pemalsuan data penelitian.

## A. Kriteria narasumber
| Kriteria | Syarat | Cara verifikasi |
|---|---|---|
| Pengalaman | ≥ 3 tahun sebagai QA Engineer / Software Tester / SDET | Profil LinkedIn atau CV; tanyakan riwayat kerja di awal wawancara |
| Peran | Pernah menyusun test case manual **dan** menulis/menjalankan otomasi | Tanyakan tools yang dipakai |
| Independensi | Bukan bagian dari tim SaintP/Plugo (agar objektif) | Tanyakan |

## B. Cara mencari narasumber
1. **LinkedIn**: cari "QA Engineer", "Software Tester", atau "SDET" dengan lokasi Indonesia, lalu kirim pesan singkat (template di bawah).
2. **Jaringan kampus**: alumni prodi yang bekerja sebagai QA (minta bantuan dosen atau himpunan).
3. **Komunitas & meetup** QA/testing di kotamu, atau grup komunitas pengembang lokal.
4. **Perusahaan software lokal** (software house atau startup): hubungi bagian HR atau QA Lead.

**Template pesan ajakan**
> Halo Kak [Nama], saya [nama], mahasiswa [prodi/kampus]. Saya sedang mengerjakan tugas mata kuliah [nama MK] tentang pengujian perangkat lunak berbasis ISO/IEC/IEEE 29119 pada situs toko online SaintP Jakarta. Bolehkah saya mewawancarai Kakak sekitar 30–45 menit (online via Zoom/Meet atau tatap muka) tentang praktik QA di industri? Jawaban hanya dipakai untuk tugas kuliah, dan nama bisa disamarkan bila Kakak berkenan. Terima kasih 🙏

## C. Persiapan
- Kirim lembar persetujuan (`02-lembar-persetujuan.md`) sebelum wawancara.
- Minta izin **merekam** (audio/video). Tanpa izin, cukup catat.
- Siapkan ringkasan temuan pengujian (`docs/07`, `docs/08`) untuk dimintai pendapat.
- Durasi: 30–45 menit. Media: Zoom/Google Meet (online) atau tatap muka (offline).

## D. Daftar pertanyaan (semi-terstruktur)

### 1. Profil (5 menit)
1. Sudah berapa lama Anda bekerja di bidang QA/testing? Di industri apa saja?
2. Apa peran dan tanggung jawab Anda saat ini?

### 2. Proses & standar (10 menit)
3. Bagaimana alur pengujian di tim Anda, dari perencanaan sampai pelaporan?
4. Apakah tim Anda merujuk standar seperti ISO/IEC/IEEE 29119, ISO/IEC 25010, atau IEEE 730/1012? Jika tidak, standar atau kerangka apa yang dipakai (mis. ISTQB, internal)?
5. Dokumen uji apa yang wajib ada di tim Anda (test plan, test case, bug report, test summary)?
6. Bagaimana Anda menentukan prioritas pengujian ketika waktu terbatas (risk-based testing)?

### 3. Teknik manual (10 menit)
7. Kapan Anda memakai black-box, white-box, dan grey-box testing? Apakah QA di tempat Anda ikut melakukan white-box, atau itu porsi developer?
8. Teknik desain test case apa yang paling sering Anda pakai (EP, BVA, decision table, state transition, exploratory)? Bisa beri contoh kasus nyata?
9. Seberapa penting exploratory testing dibanding test case yang tertulis?

### 4. Otomasi (10 menit)
10. Tools otomasi apa yang Anda pakai (Selenium, Playwright, Cypress, Katalon, Appium, k6/JMeter)? Mengapa?
11. Bagaimana memutuskan test mana yang diotomasi dan mana yang tetap manual?
12. Apakah otomasi dijalankan di CI/CD? Bagaimana menangani *flaky test*?
13. Pendekatan keyword-driven / data-driven / Page Object Model: mana yang Anda pakai?

### 5. Umpan balik atas pengujian SaintP (5–10 menit)
14. *(Tunjukkan ringkasan `docs/08`)* Menurut Anda, apakah cakupan dan metode pengujian ini sudah memadai untuk toko online skala kecil–menengah? Bagaimana Anda menguji sistem produksi milik klien tanpa merusak data (etika & izin)?
15. Bagaimana Anda menilai severity INC-01 (jumlah melebihi stok) dan INC-08 (pelacak tanpa persetujuan)? Apakah Anda setuju dengan penilaian kami?
16. Apa yang akan Anda tambahkan atau ubah dari strategi pengujian ini?

### 6. Penutup
17. Saran untuk mahasiswa yang ingin berkarier sebagai QA?
18. Bolehkah nama dan jabatan Anda dicantumkan di laporan, atau disamarkan?

## E. Setelah wawancara
1. Transkrip rekaman ke `03-template-transkrip.md` (salin jadi `transkrip-narasumber-1.md`).
2. Ringkas temuan di `04-ringkasan-hasil-wawancara.md`, lalu kaitkan dengan metode di `docs/09`.
3. Simpan bukti (screenshot Zoom/foto bersama, persetujuan tertulis) di `wawancara/bukti/`. Jangan unggah rekaman ke repo publik tanpa izin tertulis narasumber.
