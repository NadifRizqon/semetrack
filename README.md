# SemeTrack

Aplikasi web *full-stack* manajemen jadwal semester dan matriks absensi terpadu berbasis **Laravel, Inertia.js, React, Tailwind CSS, dan MySQL**. Dirancang agar mahasiswa atau siswa dapat memantau seluruh jadwal kuliah beserta status batas aman kehadiran (75%) dalam satu layar tanpa perpindahan halaman.

## Fitur Utama

- **Matriks Absensi Terpadu:** Satu tabel untuk seluruh mata kuliah dengan kolom kiri *sticky*, dukungan durasi minggu dinamis per mata kuliah (1–24 minggu), dan penanda otomatis **Rawan (<75%)**.
- **Optimistic UI & Atomic Rollback:** Perubahan status sel (`Kosong → Hadir → Absen`) langsung diperbarui secara instan di antarmuka dan disinkronkan via Axios, dengan *rollback* spesifik per sel jika permintaan ke server gagal.
- **Manajemen Jadwal Semester:** Pencatatan hari, jam ke-sekian (`Jam 1–3`), rentang waktu, ruangan, pengajar, serta filter hari & pencarian yang tersinkronisasi dengan URL query (`?hari=...&q=...`).
- **Multi-User & Isolasi Data:** Autentikasi sesi Laravel (Login, Register, Pengaturan Profil, Ubah Kata Sandi, Hapus Akun) dengan validasi kepemilikan (*ownership guard*) di sisi server.
- **Integritas Database:** *Composite unique constraint* `(course_id, week)`, *cascading delete*, dan `DB::transaction` otomatis saat durasi minggu diperkecil.
- **Aksesibilitas & Ekspor Data:** Dialog native `<dialog>` dengan *focus restoration*, indikator `:focus-visible`, dukungan `prefers-reduced-motion`, serta ekspor cadangan data ke JSON.

## Tech Stack

- **Backend:** PHP 8.2+, Laravel 12, MySQL
- **Bridge & Frontend:** Inertia.js, React 19, Tailwind CSS v4, Motion, Lucide Icons, Axios
- **Build Tool:** Vite

## Menjalankan di Lokal

```bash
# 1. Clone repositori
git clone [https://github.com/USERNAME_KAMU/semetrack.git](https://github.com/USERNAME_KAMU/semetrack.git)
cd semetrack

# 2. Install dependency PHP dan Node.js
composer install
npm install

# 3. Salin konfigurasi environment & buat APP_KEY
cp .env.example .env
php artisan key:generate