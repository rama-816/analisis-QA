# Diagram Flow 2: Proses Pembuatan UAT Report

## Diagram

```mermaid
flowchart TD
    A([Eksekusi UAT selesai]) --> B["Kumpulkan hasil test case"]
    B --> C["Rekap status: Pass, Fail, Blocked"]
    C --> D["Kumpulkan evidence: screenshot dan log"]
    D --> E["Rekap defect: severity dan status"]
    E --> F["Hitung metrik: pass rate dan coverage"]
    F --> G["Susun UAT Report"]
    G --> H{"Review internal QA"}
    H -- Revisi --> G
    H -- Disetujui --> I["Kirim ke Stakeholder"]
    I --> J{"Stakeholder setuju?"}
    J -- Tidak --> K["Tindak lanjut defect dan catatan"]
    K --> B
    J -- Ya --> L["Sign-off dan arsip di repository"]
    L --> M([Selesai])
```

## Isi Standar UAT Report

1. Ringkasan eksekutif
2. Scope dan environment
3. Rekap hasil test case (Pass, Fail, Blocked)
4. Daftar defect dan statusnya
5. Rekomendasi (Go atau No-Go)
6. Lampiran evidence

## Referensi Dokumentasi

- Folder dokumentasi utama: https://github.com/rama-816/analisis-QA/tree/main/docs

## Link Test Case

> Ganti nama file di bawah sesuai file asli di folder `docs`.

| Dokumen | URL |
|---|---|
| Hasil Test Case (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/test-case.md |
| UAT Report (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/uat-report.md |
