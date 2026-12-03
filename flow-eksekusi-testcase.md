# Diagram Flow 3: Eksekusi Test Case

## Diagram

```mermaid
flowchart TD
    A([Mulai eksekusi]) --> B["Ambil test case dari daftar"]
    B --> C["Cek precondition dan data uji"]
    C --> D{"Siap dijalankan?"}
    D -- Tidak --> E["Tandai Blocked dan laporkan kendala"]
    D -- Ya --> F["Jalankan langkah test"]
    F --> G["Bandingkan hasil aktual vs ekspektasi"]
    G --> H{"Sesuai?"}
    H -- Ya --> I["Status: Pass"]
    H -- Tidak --> J["Status: Fail"]
    I --> K["Simpan evidence"]
    J --> K
    E --> L
    K --> L["Update dokumentasi test case"]
    L --> M{"Masih ada test case?"}
    M -- Ya --> B
    M -- Tidak --> N([Selesai])
```

## Referensi Dokumentasi

- Folder dokumentasi utama: https://github.com/rama-816/analisis-QA/tree/main/docs

## Link Test Case

> Ganti nama file di bawah sesuai file asli di folder `docs`.

| Dokumen | URL |
|---|---|
| Daftar Test Case (placeholder) | https://github.com/rama-816/analisis-QA/blob/main/docs/test-case.md |
| Evidence Eksekusi (placeholder) | https://github.com/rama-816/analisis-QA/tree/main/docs |
