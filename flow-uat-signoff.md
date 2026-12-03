# Diagram Flow 5: UAT Sign-off dan Go-Live Decision

## Diagram

```mermaid
flowchart TD
    A([UAT Report final]) --> B["Review exit criteria"]
    B --> C{"Semua test case kritikal Pass?"}
    C -- Tidak --> D["Perbaikan dan retest"]
    D --> B
    C -- Ya --> E{"Defect Critical atau Major masih open?"}
    E -- Ya --> D
    E -- Tidak --> F["Presentasi hasil ke Stakeholder"]
    F --> G{"Keputusan"}
    G -- No-Go --> H["Catat alasan dan rencana tindak lanjut"]
    H --> D
    G -- Go --> I["Tanda tangan UAT Sign-off"]
    I --> J["Arsipkan dokumen di repository"]
    J --> K["Serahkan ke tim Release atau Deployment"]
    K --> L([Selesai])
```

## Exit Criteria (acuan)

- 100% test case kritikal berstatus Pass
- Tidak ada defect Critical atau Major yang masih open
- UAT Report sudah direview dan disetujui
- Sign-off tertulis dari business owner

## Referensi Dokumentasi

- Folder dokumentasi utama: https://github.com/rama-816/analisis-QA/tree/main/docs

## Link Test Case

> Ganti nama file di bawah sesuai file asli di folder `docs`.

| Dokumen | URL |
|---|---|
| Test Case (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/test-case.md |
| UAT Report (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/uat-report.md |
| Form Sign-off (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/uat-signoff.md |
