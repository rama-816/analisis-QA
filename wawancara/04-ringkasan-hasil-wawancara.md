# Ringkasan & Analisis Hasil Wawancara

*(Diisi setelah wawancara nyata dilakukan. Hapus catatan miring ini setelah selesai.)*

## Profil narasumber
| Kode | Jabatan | Pengalaman | Industri | Media |
|---|---|---|---|---|
| A |QA Enginer | 6 tahun | kesehatan&kebugaran | |

## Temuan utama
| Tema | Pernyataan kunci narasumber | Kaitan dengan pengujian SaintP (docs/…) | Tindak lanjut |
|---|---|---|---|
| Standar & proses |QA terlibat secara end-to-end, mulai dari requirement analysis, test planning, test case development, pengujian, bug reporting, retesting, UAT, hingga monitoring setelah rilis. Pengujian mengacu pada standar industri dan perusahaan. | `docs/02`, `docs/03` | |
| Teknik manual |Test case dikelompokkan menjadi positive case, negative case, dan edge case. Pengujian manual lebih sesuai untuk aspek visual, animasi, interaksi pengguna, dan user experience yang sulit diotomasi. | `docs/04`, `docs/05` | |
| Otomasi |Test case yang cocok diotomasi adalah yang memungkinkan secara teknis, memiliki critical flow, dan bersifat repetitif. Otomasi yang dilakukan mahasiswa sudah cukup baik untuk pembelajaran, tetapi masih dapat dikembangkan dari sisi struktur dan skalabilitas. | `docs/06` | |
| Penilaian temuan |Temuan penambahan jumlah barang melebihi stok merupakan kemungkinan bug yang perlu diverifikasi. Severity dinilai tidak major karena checkout tetap tidak dapat diselesaikan, tetapi kondisi tersebut kurang baik dari sisi user experience. | `docs/07` | |
| Saran perbaikan strategi |Pengujian sebaiknya memiliki scope dan out of scope yang jelas. Jika dokumen requirement tidak tersedia, best practice dapat dijadikan acuan dalam exploratory testing dan pemberian rekomendasi.| `docs/08` | |

## Perbandingan praktik industri vs pengujian ini
| Aspek | Praktik narasumber | Pengujian ini | Kesimpulan |
|---|---|---|---|
| Dokumentasi | | Rencana uji, desain kasus uji, log manual, laporan insiden, kesimpulan | |
| Pembagian manual vs otomatis | | 27 kasus manual, 26 test otomatis | |
| Tools | | Browser + DevTools, suite JS keyword-driven | |

## Kesimpulan wawancara
Berdasarkan hasil wawancara dengan Agus Budiman selaku QA Engineer di FIT HUB, strategi pengujian website SaintP yang dilakukan oleh kelompok kami sudah cukup baik untuk tahap pembelajaran. Narasumber memberikan penilaian positif terhadap penerapan pengujian manual dan otomatis, penentuan prioritas berdasarkan risiko, serta kemampuan menemukan kemungkinan bug pada website yang sudah berjalan di lingkungan production.

Namun, narasumber memberikan beberapa masukan terkait kejelasan ruang lingkup pengujian, kelengkapan dokumentasi, dan penilaian severity. Temuan mengenai penambahan jumlah barang melebihi stok dinilai tidak termasuk kategori major karena pengguna tetap tidak dapat menyelesaikan checkout, meskipun kondisi tersebut mengurangi kualitas user experience. Narasumber juga menyarankan agar struktur otomasi dikembangkan supaya lebih terstandarisasi dan mudah dikembangkan.

Sebagai respons terhadap masukan tersebut, kelompok kami akan memperjelas scope dan out of scope pengujian, melengkapi dokumentasi bug report, serta meninjau kembali penilaian severity berdasarkan dampaknya terhadap pengguna. Selain itu, kami akan memprioritaskan otomasi pada alur utama dan pengujian berulang, serta menggunakan best practice sebagai acuan dalam exploratory testing ketika dokumen requirement tidak tersedia.
