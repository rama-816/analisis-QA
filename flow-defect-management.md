# Diagram Flow 4: Defect Management

## Diagram

```mermaid
flowchart TD
    A([Defect ditemukan saat UAT]) --> B["Catat defect: langkah, ekspektasi, aktual, evidence"]
    B --> C["Tentukan severity dan prioritas"]
    C --> D["Assign ke Developer"]
    D --> E{"Valid?"}
    E -- Tidak --> F["Status: Rejected atau Duplicate"]
    E -- Ya --> G["Status: In Progress"]
    G --> H["Developer memperbaiki"]
    H --> I["Deploy ke environment UAT"]
    I --> J["QA atau User melakukan Retest"]
    J --> K{"Defect teratasi?"}
    K -- Tidak --> L["Status: Reopened"]
    L --> G
    K -- Ya --> M["Status: Closed"]
    F --> N["Update UAT Report"]
    M --> N
    N --> O([Selesai])
```

## Klasifikasi Severity (acuan)

| Severity | Deskripsi |
|---|---|
| Critical | Sistem tidak bisa digunakan, proses bisnis utama terhenti |
| Major | Fungsi penting gagal, ada workaround terbatas |
| Minor | Fungsi sekunder bermasalah, dampak kecil |
| Trivial | Kosmetik atau typo |

## Referensi Dokumentasi

- Folder dokumentasi utama: https://github.com/rama-816/analisis-QA/tree/main/docs

## Link Test Case

> Ganti nama file di bawah sesuai file asli di folder `docs`.

| Dokumen | URL |
|---|---|
| Test Case terkait defect (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/test-case.md |
| Log Defect (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/defect-log.md |
