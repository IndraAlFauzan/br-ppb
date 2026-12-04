# Backend PPB

REST API produk menggunakan NestJS, TypeScript, TypeORM, dan MySQL.

## Menjalankan API dan MySQL dengan Docker

Persyaratan: Docker dengan Docker Compose.

Salin konfigurasi dan ubah password database di `.env`:

```bash
cp .env.example .env
```

```dotenv
PORT=3000
HOST_PORT=3000
DB_HOST=db
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password-kuat
DB_DATABASE=ecommerce
CORS_ORIGINS=
```

Isi `DB_PASSWORD` dengan password baru yang kuat. Password ini digunakan MySQL dan API. Jika `.env` sudah dibuat sebelum konfigurasi ini, tambahkan atau isi `DB_PASSWORD` secara manual. `CORS_ORIGINS` hanya diperlukan jika API diakses dari browser; isi dengan origin frontend, misalnya `http://localhost:5173`.

Bangun dan jalankan kedua container:

```bash
docker compose up --build
```

Compose akan membuat database `ecommerce` dan tabel `products` secara otomatis saat MySQL pertama kali dimulai. Data MySQL disimpan di Docker volume `mysql_data` agar tetap ada setelah container dihentikan.

API tersedia di `http://localhost:3000`; health check tersedia di `GET /up`. Jika port host 3000 sudah digunakan, ubah `HOST_PORT` di `.env` (misalnya menjadi `3001`); API tetap mendengarkan di port 3000 di dalam container. Hentikan container dengan `Ctrl+C`, atau jalankan `docker compose down`. Perintah `docker compose down -v` juga menghapus volume dan seluruh data database.

Pemetaan port lokal ada di `compose.override.yaml`. Coolify memakai `compose.yaml` dan mengarahkan domain ke service `api` pada port container `3000`, tanpa mengikat port host.

## Menjalankan tanpa Docker (opsional)

Persyaratan: Node.js 22 atau lebih baru dan MySQL. Buat database dan tabel `products` menggunakan `database/schema.sql`, atur koneksi pada `.env`, lalu jalankan:

```bash
npm install
npm run start:dev
```
