# EduCapy 🎓

EduCapy adalah platform aplikasi les privat yang menjembatani murid dengan guru secara efisien. Aplikasi ini dirancang untuk memberikan fleksibilitas dalam pendaftaran, penjadwalan les privat melalui website, termasuk fitur **Split Booking** yang memungkinkan murid mencari guru pengganti apabila guru utama tidak tersedia pada rentang kontrak masa belajar yang diinginkan.

## ✨ Fitur Utama

#### **Murid**
   - **Pencarian & Pendaftaran:** Murid dapat memilih guru dan mendaftar jadwal les berdasarkan kesediaan guru.
   - **Split Booking (Guru Pengganti):** Sistem otomatis mendeteksi jika masa kontrak melebihi kesediaan guru utama dan menawarkan opsi guru pengganti.
   - **Dashboard & Jadwal:** Pantau kelas hari ini, mendatang, selesai, dan dibatalkan secara real-time.
   - **Autentikasi JWT:** Keamanan data sesi menggunakan JSON Web Token.

#### **Guru**
   - **Manajemen Kesediaan:** Fleksibilitas dalam mendaftarkan rentang tanggal dan jam mengajar.
   - **Kalender & Dashboard:** Visualisasi jadwal dalam bentuk kalender dan manajemen histori sesi (ubah/batal).

#### **Admin**
   - **Manajemen User:** Kontrol penuh atas data akun murid dan guru.
   - **Manajemen Akademik:** Pengelolaan mata pelajaran dan tingkat pendidikan.

## 🛠️ Tech Stack

- **Frontend:** React (Vite), TypeScript, Tailwind CSS, Lucide React.
- **Backend:** Node.js, Express.js, MySQL (mysql2 pool), JWT.

---

## ⚙️ Panduan Instalasi & Setup

## 1. Setup Database (MySQL)
1. Nyalakan server MySQL (misalnya lewat **XAMPP** atau **MySQL Workbench**).
2. Buat database baru dengan nama **`educapy`**.
3. Jalankan file **`EduCapy.sql`** yang ada di root folder untuk membuat skema tabel dan data dummy.
4. Konfigurasi file **`.env`** di folder `backend` sesuai kebutuhan:

   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=educapy
   DB_PORT=3306
   JWT_SECRET="secret123!"

### 2. Instalasi Dependensi

Jalankan perintah berikut di folder **backend** dan **frontend**:

```bash
# Di terminal 1 (Backend)
cd backend && npm install

# Di terminal 2 (Frontend)
cd frontend && npm install
```

### 3. Menjalankan Aplikasi

```bash
# Terminal 1 (Backend)
cd backend && npm run dev

# Terminal 2 (Frontend)
cd frontend && npm run dev
```

---

## 🔑 Daftar Akun Dummy

| Role      | Nama          | Email                    | Password   |
| :-------- | :------------ | :----------------------- | :--------- |
| **Admin** | Superadmin    | `admin@educapy.com`      | `admin123` |
| **Guru**  | Agus          | `Agus@gmail.com`         | `murid123` |
| **Guru**  | Kapi          | `Kapi@gmail.com`         | `murid123` |
| **Guru**  | Doni          | `Doni@gmail.com`         | `murid123` |
| **Murid** | John Doe      | `JohnDoe@gmail.com`      | `murid123` |
| **Murid** | Hansel        | `Hansel@gmail.com`       | `murid123` |
| **Murid** | Ivan Kumalala | `ivankumalala@gmail.com` | `murid123` |

---

## 📂 Struktur Proyek

- `/backend`: API server, konfigurasi database, dan logic autentikasi.
- `/frontend`: Interface pengguna, state management, dan styling.
- `EduCapy.sql`: Skema database lengkap dengan data dummy terbaru.

## Struktur Folder dan File Proyek

```text
EduCapy/
├── readme.md                         -> Fitur aplikasi dan panduan instalasi
├── EduCapy.sql                       -> Skema database dan data contoh
├── package-lock.json                 -> Lockfile npm pada root proyek
├── backend/                          -> API server dan akses database
│   ├── README.md                     -> README backend
│   ├── package.json                  -> Dependensi dan perintah backend
│   ├── package-lock.json             -> Lockfile dependensi backend
│   ├── index.js                      -> Entry point Express dan pemasangan route API
│   ├── config/
│   │   └── db.js                     -> Konfigurasi koneksi/pool MySQL
│   ├── middlewares/
│   │   └── authMiddleware.js         -> Verifikasi token dan hak akses
│   └── routes/
│       ├── index.js                  -> Penggabungan route API
│       ├── auth.js                   -> Registrasi murid dan login
│       ├── admin.js                  -> API admin untuk pengguna, pelajaran, dan dashboard
│       ├── guru.js                   -> API guru untuk kesediaan, kalender, sesi, dan dashboard
│       ├── murid.js                  -> API murid untuk pencarian guru, booking, jadwal, dan riwayat
│       └── jadwalMurid.js            -> Route jadwal lama yang saat ini dikomentari
└── frontend/                         -> Antarmuka web React
    ├── README.md                     -> README template React/Vite
    ├── package.json                  -> Dependensi dan perintah frontend
    ├── package-lock.json             -> Lockfile dependensi frontend
    ├── index.html                    -> HTML utama aplikasi
    ├── vite.config.ts                -> Konfigurasi Vite
    ├── tsconfig.json                 -> Konfigurasi TypeScript utama
    ├── tsconfig.app.json             -> Konfigurasi TypeScript aplikasi
    ├── tsconfig.node.json            -> Konfigurasi TypeScript tooling Node
    ├── tailwind.config.js            -> Konfigurasi Tailwind
    ├── eslint.config.js              -> Konfigurasi ESLint
    ├── components.json               -> Konfigurasi komponen UI
    ├── public/                       -> Berkas publik yang disajikan langsung
    │   ├── favicon.svg               -> Ikon situs
    │   └── icons.svg                 -> Kumpulan ikon
    └── src/                          -> Source code frontend
        ├── main.tsx                  -> Bootstrap/render aplikasi React
        ├── App.tsx                   -> Routing, layout, dan pembatasan akses
        ├── index.css                 -> Style global
        ├── assets/                   -> Gambar dan aset frontend
        │   ├── hero.png              -> Gambar hero
        │   ├── logo-educapy 1.png    -> Logo Educapy
        │   ├── react.svg             -> Aset React template
        │   └── vite.svg              -> Aset Vite template
        ├── lib/
        │   └── utils.ts              -> Utilitas aplikasi, termasuk pengolahan token/role
        ├── components/               -> Komponen UI yang digunakan ulang
        │   ├── DaftarForm.tsx        -> Form booking les dan pilihan guru pengganti
        │   ├── DetailSesi.tsx        -> Komponen detail sesi
        │   ├── sidebar.tsx           -> Navigasi berdasarkan role pengguna
        │   ├── upperMenu.tsx         -> Header aplikasi dan sign-out
        │   └── ui/                   -> Komponen dasar UI seperti tombol, kartu, dialog, input, dan tabel
        └── pages/                    -> Halaman aplikasi
            ├── Login.tsx             -> Halaman login pengguna
            ├── Register.tsx          -> Halaman registrasi
            ├── MainPages.tsx         -> Halaman utama/dashboard murid
            ├── Jadwal.tsx            -> Jadwal les murid
            ├── Kelas.tsx             -> Pencarian guru/kelas
            ├── RiwayatKelas.tsx      -> Riwayat kelas murid
            ├── admin/                -> Halaman admin
            │   ├── AdminLogin.tsx    -> Login admin
            │   ├── AdminDashboard.tsx -> Dashboard admin
            │   ├── ManajemenGuru.tsx -> Manajemen data guru
            │   ├── ManajemenMurid.tsx -> Manajemen data murid
            │   └── ManajemenPelajaran.tsx -> Manajemen mata pelajaran
            └── guru/                 -> Halaman guru
                ├── DashboardPage.tsx -> Dashboard guru
                ├── KetersediaanPage.tsx -> Pengaturan ketersediaan mengajar
                ├── ManajemenKalender.tsx -> Kalender/jadwal guru
                └── DaftarBooking.tsx -> Daftar booking/sesi guru
```

Catatan: Folder `Sprint 1` sampai `Sprint 6` berisi salinan untuk praktik dan bukan bagian dari struktur source utama aplikasi.
