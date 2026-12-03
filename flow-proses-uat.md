# Diagram Flow 1: Proses UAT (User Acceptance Testing)

## Diagram

```mermaid
flowchart TD
    A([Mulai]) --> B["Review Requirement dan Acceptance Criteria"]
    B --> C["Susun UAT Plan dan Scope"]
    C --> D["Buat Test Case dan Skenario UAT"]
    D --> E["Siapkan Environment dan Data Uji"]
    E --> F{"Entry Criteria terpenuhi?"}
    F -- Tidak --> E
    F -- Ya --> G["Eksekusi Test Case oleh User"]
    G --> H{"Hasil sesuai ekspektasi?"}
    H -- Pass --> I["Catat hasil dan evidence"]
    H -- Fail --> J["Catat defect"]
    J --> K["Perbaikan oleh Developer"]
    K --> L["Retest"]
    L --> H
    I --> M{"Semua test case selesai?"}
    M -- Belum --> G
    M -- Sudah --> N["Susun UAT Report"]
    N --> O["Sign-off oleh Stakeholder"]
    O --> P([Selesai])
```

## Referensi Dokumentasi

- Folder dokumentasi utama: https://github.com/rama-816/analisis-QA/tree/main/docs

## Link Test Case

> Ganti nama file di bawah sesuai file asli di folder `docs`.

| Langkah | Dokumen | URL |
|---|---|---|
| Test Case / Skenario UAT | `test-case.md` (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/test-case.md |
| UAT Plan | `uat-plan.md` (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/uat-plan.md |
| Evidence | folder evidence (placeholder) | https://github.com/rama-816/analisis-QA/tree/main/docs |
