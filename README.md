# BelajarTKA — TKA Sejarah SMA

Aplikasi web belajar **Tes Kemampuan Akademik (TKA) Sejarah SMA** berbasis multi-halaman HTML dengan materi lengkap 22 Set Sejarah SMA (Kelas 10–12), linimasa kronologis, kartu hafalan konsep, dan 6 paket latihan soal (masing-masing **20 soal** lengkap dengan **pembahasan di akhir**).

## Fitur Utama

- **6 Halaman HTML Terpisah** (kompatibel langsung dibuka lewat `file://`, server lokal, maupun **GitHub Pages**):
  - `index.html` — Halaman Masuk & Daftar Akun
  - `home.html` — Beranda Belajar, filter jenjang, progres subtopik, kalender belajar, dan target mingguan
  - `materi.html` — Rangkuman 22 Set Sejarah (16 Bab), **Linimasa Sejarah**, **Kartu Hafalan (Flashcards)**, dan **Catatan Pribadi**
  - `latihan.html` — 6 Paket Soal × 20 Soal + Mode Simulasi Acak 20 Soal, timer hitung mundur, navigasi soal 1–20, dan **pembahasan lengkap seluruh 20 soal di akhir**
  - `analisis.html` — KPI skor & akurasi, ketuntasan per era, tren grafik skor, akurasi per tipe soal, dan riwayat tryout
  - `profil.html` — Pengaturan identitas siswa (dimulai kosong / Tanpa Nama), **Target Skor TKA** yang diatur sendiri, preferensi belajar, dan lencana pencapaian
- **Mulai dari Nol (`0`)**: Seluruh progres bab, streak, jam belajar, statistik analisis, dan identitas profil dimulai dari `0` / kosong sampai diisi dan dikerjakan oleh pengguna.
- **Penyimpanan Lokal (`localStorage`)**: Progres belajar, target skor, catatan bab, dan riwayat tryout tersimpan otomatis di browser.

## Struktur Folder

```text
├── index.html             # Halaman Masuk / Daftar Akun
├── home.html              # Beranda Belajar
├── materi.html            # Materi, Linimasa & Kartu Hafalan
├── latihan.html           # Latihan 20 Soal/Paket & Pembahasan Akhir
├── analisis.html          # Analisis Hasil & Riwayat Tryout
├── profil.html            # Profil Siswa & Pengaturan Target Skor
├── assets/
│   ├── app.js             # Bundle JS aplikasi (non-module IIFE)
│   └── styles.css         # Stylesheet Tailwind CSS terkompilasi
├── src/                   # Source code React + TypeScript + data Sejarah
├── server.mjs             # Server HTTP lokal (Node.js)
├── vite.bundle.config.ts  # Konfigurasi build bundle standalone ./assets
└── package.json
```

## Cara Menjalankan

### 1. Langsung di Browser / GitHub Pages
- Klik ganda `index.html` (atau `home.html`) langsung dari File Explorer, **atau**
- Aktifkan **GitHub Pages** dari branch `main` (root `/`) setelah upload ke GitHub.

### 2. Menjalankan Server Lokal
```bash
npm install
npm start
```
Lalu buka `http://localhost:5173/` atau `http://127.0.0.1:5173/`.

### 3. Rebuild Asset Setelah Mengedit `src/`
```bash
npm run build
npm run lint
```
