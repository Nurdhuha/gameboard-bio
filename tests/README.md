# Panduan Pengujian Ecoplay

Direktori ini berisi skrip pengujian otomatis **End-to-End (E2E)** dan **Load Testing** untuk platform Ecoplay.

## 1. Pengujian End-to-End (`e2e-simulation.mjs`)

Simulasi peramban berbasis `puppeteer-core` (Microsoft Edge) yang memverifikasi alur guru dan siswa secara menyeluruh di server lokal (`http://localhost:3000`).

Pastikan dev server sudah berjalan (`npm run dev`), lalu jalankan:
```bash
node tests/e2e-simulation.mjs
```
Panduan skenario pengujian manual/otomatis dapat dibaca di [`docs/guides/SKENARIO PENGUJIAN.md`](../docs/guides/SKENARIO%20PENGUJIAN.md).

## 2. Pengujian Beban (`load-test/`)

Menguji ketahanan API (Vercel Serverless / backend lokal) dengan simulasi virtual users guru & siswa:
- `smoke-vercel`: 5 siswa + 1 guru (validasi fitur utama)
- `target-100`: eskalasi hingga 100 siswa serentak di 4 kelas
- `stress-beyond-100`: eskalasi hingga 200 siswa dengan *circuit breaker* otomatis

Jalankan melalui script npm dengan menentukan `TARGET_URL` atau argumen `--url=`:
```bash
npm run test:load:smoke -- --url=https://domain-anda.vercel.app
npm run test:load:100 -- --url=https://domain-anda.vercel.app
npm run test:load:stress -- --url=https://domain-anda.vercel.app
```

Jika proses pengujian terhenti sebelum pembersihan otomatis selesai, hapus sisa sesi uji menggunakan daftar sesi terakhir di `tests/load-test/reports/last-run-sessions.json`:
```bash
node tests/load-test/cleanup.mjs https://domain-anda.vercel.app
```
Laporan hasil uji tersimpan secara lokal di `tests/load-test/reports/` (diabaikan oleh `.gitignore`).
