# Topup Game API Validation 🎮

API ini dirancang untuk melakukan validasi ID Pengguna (User ID) dan ID Zona (Zone ID/Server ID) dari berbagai game populer sebelum memproses transaksi top-up. Dengan melakukan validasi ini, Anda dapat memastikan bahwa akun target benar-benar ada dan menghindari kesalahan pengiriman top-up.

API ini juga dilengkapi dengan **Interactive API Documentation Dashboard** untuk menguji endpoint secara langsung melalui antarmuka web yang modern.

## 🚀 Fitur Utama

- **Validasi Multi-Game**: Mendukung validasi data pengguna untuk game-game populer seperti Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, Honkai Star Rail, Honor of Kings, dan Magic Chess.
- **Pengecekan Real-time**: Menggunakan API terintegrasi untuk memberikan respon secara langsung.
- **Interactive Dashboard**: Antarmuka web bawaan untuk mencoba request API secara langsung.
- **Response Standardized**: Format respon sukses dan error yang konsisten.

---

## 🛠️ Persyaratan System

- **Node.js**: Versi 16.x atau lebih baru
- **NPM** atau **Yarn**
- **TypeScript** (Sudah dikonfigurasi dalam dependensi project)

---

## 📦 Instalasi & Penggunaan

1. **Clone Repository** (atau download folder project ini).
2. **Instal Dependensi**:
   ```bash
   npm install
   ```
3. **Konfigurasi Environment Variable** (Opsional):
   Buat file `.env` di direktori root jika ingin mengganti port default (3000):
   ```env
   PORT=3000
   ```
4. **Jalankan dalam Mode Development**:
   ```bash
   npm run dev
   ```
   *Server akan berjalan di `http://localhost:3000` dengan fitur auto-reload.*

5. **Build untuk Produksi**:
   ```bash
   npm run build
   ```
6. **Jalankan Aplikasi Hasil Build**:
   ```bash
   npm start
   ```

---

## 💻 Dashboard Dokumentasi Interaktif

Setelah server berjalan, Anda dapat mengakses dashboard dokumentasi interaktif melalui browser di:
👉 **[http://localhost:3000](http://localhost:3000)**

Melalui dashboard ini, Anda dapat memilih game, memasukkan parameter testing, dan melihat response langsung dari API.

---

## 📖 Referensi API

Semua endpoint menggunakan metode **`POST`** dengan format payload berupa **`application/json`**.

### Base URL
```
http://localhost:3000/v1/games
```

---

### 1. Mobile Legends: Bang Bang (MLBB)
Memvalidasi User ID dan Zone ID pemain Mobile Legends.

- **Endpoint**: `/mobile-legends`
- **Metode**: `POST`
- **Request Body**:
  ```json
  {
    "userId": "12345678",
    "zoneId": "1234"
  }
  ```
- **Response Sukses (200)**:
  ```json
  {
    "status": true,
    "message": "Success",
    "data": {
      "userName": "NicknamePemain",
      "countryCode": "ID",
      "countryName": "Indonesia",
      "userId": "12345678",
      "zoneId": "1234"
    }
  }
  ```

---

### 2. Free Fire
Memvalidasi User ID pemain Free Fire.

- **Endpoint**: `/free-fire`
- **Metode**: `POST`
- **Request Body**:
  ```json
  {
    "userId": "1234567890"
  }
  ```
- **Response Sukses (200)**:
  ```json
  {
    "status": true,
    "message": "Success",
    "data": {
      "userName": "NicknamePemain",
      "userId": "1234567890"
    }
  }
  ```

---

### 3. Magic Chess Go Go
Memvalidasi User ID dan Zone ID pemain Magic Chess Go Go.

- **Endpoint**: `/magic-chess`
- **Metode**: `POST`
- **Request Body**:
  ```json
  {
    "userId": "12345678",
    "zoneId": "1234"
  }
  ```
- **Response Sukses (200)**:
  ```json
  {
    "status": true,
    "message": "Success",
    "data": {
      "userName": "NicknamePemain",
      "userId": "12345678",
      "zoneId": "1234"
    }
  }
  ```

---

### 4. PUBG Mobile
Memvalidasi User ID pemain PUBG Mobile.

- **Endpoint**: `/pubg-mobile`
- **Metode**: `POST`
- **Request Body**:
  ```json
  {
    "userId": "5123456789"
  }
  ```
- **Response Sukses (200)**:
  ```json
  {
    "status": true,
    "message": "Success",
    "data": {
      "userName": "NicknamePemain",
      "userId": "5123456789"
    }
  }
  ```

---

### 5. Genshin Impact
Memvalidasi User ID dan Server ID pemain Genshin Impact.

- **Endpoint**: `/genshin-impact`
- **Metode**: `POST`
- **Request Body**:
  ```json
  {
    "userId": "800123456",
    "serverId": "os_asia"
  }
  ```
  *Pilihan server yang didukung:* `os_asia`, `os_euro`, `os_usa`, `os_cht`.
- **Response Sukses (200)**:
  ```json
  {
    "status": true,
    "message": "Success",
    "data": {
      "userName": "NicknamePemain",
      "userId": "800123456",
      "serverId": "os_asia"
    }
  }
  ```

---

### 6. Honkai: Star Rail
Memvalidasi User ID dan Server ID pemain Honkai: Star Rail.

- **Endpoint**: `/honkai-starrail`
- **Metode**: `POST`
- **Request Body**:
  ```json
  {
    "userId": "800123456",
    "serverId": "prod_official_asia"
  }
  ```
  *Pilihan server yang didukung:* `prod_official_asia`, `prod_official_eur`, `prod_official_usa`, `prod_official_cht`.
- **Response Sukses (200)**:
  ```json
  {
    "status": true,
    "message": "Success",
    "data": {
      "userName": "NicknamePemain",
      "userId": "800123456",
      "serverId": "prod_official_asia"
    }
  }
  ```

---

### 7. Honor of Kings
Memvalidasi User ID pemain Honor of Kings.

- **Endpoint**: `/honor-of-kings`
- **Metode**: `POST`
- **Request Body**:
  ```json
  {
    "userId": "1234567890"
  }
  ```
- **Response Sukses (200)**:
  ```json
  {
    "status": true,
    "message": "Success",
    "data": {
      "userName": "NicknamePemain",
      "userId": "1234567890"
    }
  }
  ```

---

## ⚠️ Response Error (Format Umum)

Jika input parameter tidak lengkap atau ID tidak ditemukan, API akan mengembalikan status error dengan format berikut:

#### Parameter Tidak Lengkap (400 Bad Request)
```json
{
  "status": false,
  "message": "UserId dan ZoneId diperlukan"
}
```

#### ID Tidak Ditemukan (404 Not Found)
```json
{
  "status": false,
  "message": "ID tidak ditemukan , coba periksa kembali"
}
```

---

## 📝 Lisensi
Project ini dibuat untuk tujuan pengembangan & integrasi sistem top-up mandiri. Silakan gunakan dan modifikasi sesuai kebutuhan Anda.
