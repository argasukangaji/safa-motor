# SAFA Rental

Website rental motor modern dengan frontend React dan backend Express.js, serta integrasi database MySQL menggunakan mysql2.

## Fitur utama

- Katalog motor terpusat
- Form pemesanan dengan rentang tanggal otomatis
- Upload foto KTP wajib
- Notifikasi status booking dengan SweetAlert2
- Dashboard admin untuk verifikasi pesanan
- Penyimpanan data aplikasi di MySQL

## Struktur proyek

- `backend/` : Express API + konfigurasi database
- `frontend/` : React + Vite UI

### Struktur backend

- `backend/routes/customer.js` : katalog motor publik dan pembuatan booking
- `backend/routes/admin.js` : login admin, verifikasi booking, dan CRUD motor
- `backend/middleware/requireAdmin.js` : proteksi endpoint admin
- `backend/server.js` : konfigurasi Express, database, upload, dan pemasangan route

### Struktur fitur frontend

- `frontend/src/features/customer/pages/` : halaman beranda, tentang, katalog, dan booking
- `frontend/src/features/admin/AdminLoginPage.jsx` : halaman login admin
- `frontend/src/features/admin/AdminDashboard.jsx` : dashboard verifikasi booking dan pengelolaan motor
- `frontend/src/features/customer/useCustomerFeatures.js` : state dan alur booking pelanggan
- `frontend/src/features/admin/useAdminFeatures.js` : state dan alur admin
- `frontend/src/shared/` : API URL, formatter, dan komponen yang dipakai bersama
- `frontend/src/App.jsx` : konfigurasi halaman dan state lintas halaman
- `frontend/src/shared/SiteHeader.jsx` : navigasi utama aplikasi
- `frontend/src/App.css` : styling global dan komponen

Frontend memakai URL terpisah: `/` (beranda), `/about`, `/catalog`, `/booking`, `/admin/login`, dan `/admin`.

## Menjalankan aplikasi

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

## Konfigurasi database MySQL

Jalankan MySQL di XAMPP, buat database menggunakan `backend/init.sql`, dan sesuaikan variabel berikut di `backend/.env`:

```env
PORT=5001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=safa_rental
ADMIN_USERNAME=admin
ADMIN_PASSWORD=safa123
ADMIN_TOKEN_SECRET=safa-rental-admin-secret
```

Backend memeriksa koneksi MySQL sebelum mulai menerima request. Jika MySQL tidak tersedia, backend berhenti dengan error koneksi; aplikasi tidak menggunakan file JSON sebagai fallback. Endpoint `http://localhost:5001/api/health` melaporkan status koneksi database.

Data katalog dan booking lama telah dipindahkan ke MySQL. File `backend/data/store.json` tidak lagi dibaca atau ditulis oleh aplikasi dan dipertahankan sebagai salinan sumber sementara. Foto KTP tetap disimpan sebagai file di `backend/uploads/ktp/`, sedangkan database menyimpan path file tersebut.

## Login Admin

Akses dashboard admin memerlukan login terpisah.

- Username default: `admin`
- Password default: `safa123`

## Default akses

- Frontend: http://localhost:5173
- Backend: http://localhost:5001
