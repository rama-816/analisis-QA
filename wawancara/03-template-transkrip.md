# Transkrip Wawancara — Narasumber Agus Budiman (Linkedin)

| Atribut | Isi |
|---|---|
| Nama / samaran | Agus Budiman |
| Jabatan & perusahaan |QA Engineer FIT HUB|
| Pengalaman QA | 6 tahun |
| Tanggal & waktu | 18 November 2026. 20.00 WIB |
| Media | ✓ Zoom ☐ Google Meet ☐ Tatap muka (lokasi: ____ ) |
| Durasi | 60 menit |
| Rekaman | ✓ Ya (disimpan di: Gdrive link: https://drive.google.com/drive/folders/1Np9kPalX-z78VXZB8Q6Xi700EnWdnilD?usp=sharing ) ☐ Tidak |
| Persetujuan | ☐ Ditandatangani (lampiran: `bukti/consent-A.pdf`) |

> Tulis jawaban **apa adanya** (verbatim atau parafrase setia). Tandai bagian yang tidak jelas dengan `[tidak terdengar]`.

| No | Pertanyaan | Jawaban narasumber |
|---|---|---|
| 1 | Sudah berapa lama bekerja di bidang QA/testing? | 6 tahun, mulai dari tahun 2019. Sebelumnya pernah bekerja di Traveloka, Pegipegi, software house, dan IT consultant. |
| 2 | Peran & tanggung jawab saat ini? | Melakukan pengujian aplikasi agar sesuai dengan standar industri atau perusahaan, baik secara manual, automation, maupun agentic AI. QA juga berperan sebagai pengguna pertama dalam pengembangan fitur baru.|
| 3 | Alur pengujian di tim? |Requirement analysis, test planning, test case development, test execution, bug reporting, retesting, reporting, UAT, deployment ke production, dan monitoring setelah rilis. QA terlibat secara end-to-end. |
| 4 | Standar yang dirujuk (29119/25010/IEEE/ISTQB)? |Mengacu pada standar industri, standar perusahaan, dan standar QA yang telah ditentukan oleh tim. Tidak menyebutkan standar ISO, IEEE, atau ISTQB secara spesifik. |
| 5 | Dokumen uji wajib? |Test case, test planning, bug reporting, report rilis, serta evidence berupa data atau rekaman sebagai bukti pengujian. |
| 6 | Cara menentukan prioritas (risk-based)? |Mengelompokkan prioritas menjadi critical, high, medium, dan low. Pengujian dengan prioritas tinggi dilakukan terlebih dahulu. Penentuan prioritas proyek juga melibatkan PM dan stakeholder berdasarkan kebutuhan bisnis, risiko, kapasitas QA, dan estimasi waktu.|
| 7 | Kapan memakai black/white/grey-box? |Tidak dibahas secara spesifik dalam wawancara. |
| 8 | Teknik desain test case + contoh? |Mengelompokkan test case menjadi positive case, negative case, dan edge case. Contohnya, menguji login menggunakan email dan password yang valid, email yang tidak valid, serta password yang kurang dari batas minimum karakter. |
| 9 | Peran exploratory testing? |Digunakan untuk mengeksplorasi aplikasi dan menemukan kemungkinan bug ketika dokumen requirement tidak tersedia. Best practice dapat digunakan sebagai acuan untuk memberikan rekomendasi, tetapi temuan bug tetap perlu diverifikasi. |
| 10 | Tools otomasi & alasannya? |Menyebutkan Playwright sebagai kemungkinan framework yang digunakan mahasiswa berdasarkan script JavaScript. Narasumber juga menggunakan AI untuk membantu pembuatan script automation, dokumentasi, test case, dan pelaksanaan pengujian. Tidak menyebutkan framework automation yang digunakan di perusahaannya secara spesifik.|
| 11 | Kriteria memilih test yang diotomasi? |Test case yang memungkinkan untuk diotomasi, memiliki critical flow, dan bersifat repetitif. Contohnya pengujian login dan registrasi dalam regression testing setiap dua minggu. Automation dapat menghemat waktu dan meningkatkan ROI.|
| 12 | CI/CD & flaky test? |Tidak dibahas secara spesifik dalam wawancara. |
| 13 | Keyword-/data-driven / POM? | Tidak dibahas secara spesifik. Narasumber hanya menyampaikan bahwa struktur arsitektur automation di industri perlu dibuat scalable dan terstandardisasi.|
| 14 | Pendapat atas cakupan pengujian SaintP? |Pengujian sudah cukup baik untuk pembelajaran, terutama karena berhasil menemukan kemungkinan bug pada website production. Namun, perlu menentukan scope dan out of scope secara jelas, seperti fitur login dan pembayaran secara nyata yang tidak diuji. |
| 15 | Penilaian severity INC-01 & INC-08? |Narasumber menilai temuan bug penambahan jumlah barang melebihi stok bukan termasuk severity major karena pengguna tetap tidak dapat menyelesaikan checkout. Namun, kondisi tersebut kurang baik dari sisi user experience. Tidak ada penilaian terpisah berdasarkan kode INC-01 dan INC-08.|
| 16 | Yang akan ditambah/diubah? |Memperjelas scope dan out of scope, mengetahui requirement aplikasi, serta membuat bug report yang memuat step to reproduce, actual result, expected result, dan evidence. Pada kasus stok, tombol penambahan barang sebaiknya dinonaktifkan atau menampilkan pesan kesalahan ketika jumlah barang melebihi stok.|
| 17 | Saran untuk mahasiswa? |Memperkuat fundamental QA, memahami teknik testing dan SDLC, mempelajari dokumentasi, coding, serta framework testing. Mahasiswa juga perlu melakukan praktik langsung, berpikir kritis, mengikuti perkembangan tools QA, dan memposisikan diri sebagai pengguna aplikasi.|
| 18 | Izin pencantuman nama? |Narasumber memberikan izin untuk mencantumkan nama dan jabatannya sebagai QA Engineer dalam laporan wawancara.|
