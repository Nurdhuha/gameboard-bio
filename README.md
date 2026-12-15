# Ecoplay - Web Board Game Edukatif Ekosistem

Aplikasi permainan papan edukasi biologi berbasis web (*Full Digital Interactive Web App*) pada materi **Ekosistem**, dirancang untuk melatih **6 Indikator Keterampilan Berpikir Kritis** (Facione: Interpretasi, Analisis, Evaluasi, Inferensi, Eksplanasi, dan Regulasi Diri) pada level kognitif C2 hingga C5.

---

## 🎯 Fitur & Struktur Antarmuka

Aplikasi ini memisahkan peran pengguna secara terstruktur melalui sistem *routing*:

### 1. 🎒 Interface Murid (`/`)
* **Halaman Pemilihan Kelompok:** Siswa memilih identitas kelompok (default 3 kelompok satwa: Harimau 🐯, Elang 🦅, Komodo 🦎) sebelum masuk ke papan permainan.
* **Papan Interaktif Racetrack:** 50 petak terbagi dalam 4 zona ekosistem yang dilengkapi *smart camera focus*, kontrol sentuh *pinch-to-zoom*, dan *drag-to-pan*.
* **Pengerjaan LKPD Digital:** 24 aktivitas (*Challenge* & *Riddle*) yang memuat instruksi autentik, stimulus pengamatan, dan form jawaban.
* **Kamera Bukti Lapangan:** Fitur ambil foto langsung menggunakan kamera *smartphone* untuk dokumentasi pengamatan komponen biotik/abiotik.
* **Refleksi Regulasi Diri:** Fitur pengecekan kunci rujukan konsep biologi dan catatan perbaikan jawaban mandiri.
* **Aturan Permainan Terintegrasi:** Akses cepat panduan tata tertib permainan, sistem zona, dan mekanisme poin kompetisi.
* **Klasemen Leaderboard:** Pemantauan skor akumulasi LKPD dan poin lencana kecepatan.

### 2. 👨‍🏫 Interface Guru (`/teacher` atau `/teachers`)
* **Sesi Spin Wheel (Roda Putar):** Menentukan urutan giliran kelompok (Giliran 1 s/d n) di layar proyektor kelas sebelum penjelajahan dimulai.
* **Layar Proyektor Monitoring:** Guru fokus memantau posisi seluruh pion siswa di papan secara *live* tanpa mengontrol jalannya pion.
* **Panel Penilaian Rubrik LKPD (Bagian H):** Form penilaian jawaban siswa dengan skor resmi:
  * **Skor 3:** Lengkap dan tepat, didukung bukti data pengamatan/rujukan.
  * **Skor 2:** Cukup lengkap, bukti kurang mendalam.
  * **Skor 1:** Belum lengkap, bukti minim.
  * **Skor 0:** Tidak relevan / tidak dikerjakan.
* **Pencatatan Lencana Zona (Bagian C):** Formulir penetapan peraih bonus kecepatan tiba di petak lencana (Juara 1: +3 pt, Juara 2: +2 pt, Juara 3: +1 pt).
* **Manajemen Kelompok:** Guru dapat menambah kelompok baru secara dinamis atau mereset data permainan untuk kelas baru.

### 3. 📚 Halaman Materi Ekosistem (`/materi`)
* Ringkasan materi ekosistem (komponen biotik-abiotik, interaksi antarmakhluk hidup, rantai makanan, piramida trofik, dan jenis bioma) sebagai rujukan belajar siswa & guru.

---

## 🛠️ Tech Stack

* **Frontend:** React 18, TypeScript, Vite
* **Styling:** Tailwind CSS (Desain minimalis, estetika *calming porcelain*, Google Font *Lexend*)
* **Routing:** React Router DOM v7
* **Ikonografi & Animasi:** Lucide React, Canvas Confetti
* **Grafis Papan:** Vector SVG Racetrack dengan dukungan Touch Gestures
* **Backend & Database:** Express, Socket.io, Knex, PostgreSQL / Supabase, plus entrypoint Serverless Vercel (`api/index.js`)

---

## 🚀 Panduan Menjalankan Proyek

### 1. Instalasi Dependensi & Konfigurasi
```bash
npm install
npm --prefix backend install
```
Salin [`.env.example`](./.env.example) dan [`backend/.env.example`](./backend/.env.example) menjadi `.env` sesuai kredensial database Anda. Untuk panduan setup database Supabase & skema SQL, lihat [`backend/README.md`](./backend/README.md).

### 2. Jalankan Server Pengembangan (Dev)
```bash
# Terminal 1: Frontend Vite (port 3000)
npm run dev

# Terminal 2: Backend Express + WebSocket (port 5000, opsional)
npm run backend
```
Aplikasi dapat diakses melalui:
* Tampilan Murid: `http://localhost:3000/`
* Tampilan Guru: `http://localhost:3000/teacher` (atau `/teachers`)
* Materi Ekosistem: `http://localhost:3000/materi`

### 3. Kompilasi Produksi (Build)
```bash
npm run build
npm --prefix backend run build
```
Output hasil *build* frontend tersimpan di `dist/`, sedangkan kompilasi TypeScript backend tersimpan di `backend/dist/`.

### 4. Pengujian
Panduan lengkap pengujian E2E dan load test tersedia di [`tests/README.md`](./tests/README.md).

---

## 📁 Struktur Direktori

```text
├── .github/
│   └── workflows/          # GitHub Actions (supabase-keepalive.yml)
├── api/                    # Entrypoint Serverless API untuk deployment Vercel
├── backend/                # Server Express, WebSocket (Socket.io), & skema database
│   ├── src/                # Controller, route, service, middleware, & socket handler
│   ├── uploads/            # Penyimpanan lokal unggahan foto siswa
│   ├── .env.example        # Contoh environment variable backend
│   ├── README.md           # Panduan setup Supabase, REST API, & WebSocket
│   └── schema.sql          # Skema DDL database PostgreSQL / Supabase
├── docs/                   # Dokumentasi proyek terstruktur (lihat docs/README.md)
│   ├── curriculum/         # Dokumen materi, aturan permainan, & kisi-kisi (.docx)
│   ├── design/             # File sumber desain papan (SVG/PNG)
│   ├── guides/             # Rencana implementasi, alur dev, & skenario pengujian
│   └── README.md           # Indeks seluruh dokumentasi
├── public/                 # Aset statis web produksi (board-bg.webp, biology-pattern.jpg, materi/)
├── src/
│   ├── components/
│   │   ├── auth/           # TeacherLoginScreen
│   │   ├── board/          # GameBoard, PawnMarker, TileMarker, MobileBoard
│   │   ├── dashboard/      # TeacherDashboardModal, Lobby, SessionCreator, SessionsModal, Toolbar
│   │   ├── materi/         # EcosystemMaterialPage
│   │   ├── modals/         # ActivityModal, CustomAlertModal, EndClassConfirmationModal, GameRulesModal, LeaderboardModal, PrePostTestModal
│   │   ├── spin/           # SpinWheel (Roda putar penentuan giliran)
│   │   └── student/        # TeamSelectionScreen, StudentWaitingLobby
│   ├── config/             # Konfigurasi URL API & dukungan Socket
│   ├── data/               # boardData.ts & ecosystemMaterialData.ts
│   ├── types/              # Definisi TypeScript interface
│   ├── App.tsx             # Komponen root & pengatur alur
│   ├── main.tsx            # Entry point dengan BrowserRouter
│   └── index.css           # Tailwind CSS & konfigurasi font
├── tests/                  # Skrip pengujian E2E & load test (lihat tests/README.md)
├── .env.example            # Contoh environment variable root / Vercel
├── .gitattributes          # Normalisasi line ending (LF) lintas OS
├── .gitignore              # Pengabaian file build, modul, env, & laporan uji
├── index.html              # HTML template
├── package.json            # Dependensi & script proyek
├── postcss.config.js       # Konfigurasi PostCSS
├── tailwind.config.js      # Konfigurasi Tailwind CSS
├── tsconfig.json           # Konfigurasi TypeScript
├── tsconfig.node.json      # Konfigurasi TypeScript Vite config
├── vercel.json             # Konfigurasi rewrite, cron keepalive, & deployment Vercel
└── vite.config.ts          # Konfigurasi bundler Vite
```
