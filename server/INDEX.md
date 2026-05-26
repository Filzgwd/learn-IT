# 📂 Server Folder Structure & File Guide

```
informatika-learning/
│
├── server/                              ← FOLDER API SERVER (BARU)
│   ├── 📄 00_START_HERE.md             ⭐ BACA INI DULU!
│   ├── 📄 QUICK_START.md               ⚡ Setup 5 menit
│   ├── 📄 TESTING_GUIDE.md             📖 Panduan lengkap
│   ├── 📄 README.md                    📚 API documentation
│   ├── 📄 DOCUMENTATION.md             📋 Index dokumentasi
│   ├── 📄 INDEX.md                     📂 File guide (ini)
│   │
│   ├── 📄 package.json                 📦 Dependencies npm
│   ├── 📄 .env                         🔧 Environment config
│   ├── 📄 server.js                    🚀 Main server file
│   │
│   ├── middleware/
│   │   └── 📄 auth.js                  🔐 JWT & role auth
│   │
│   ├── routes/
│   │   ├── 📄 auth.js                  🔑 Register, Login, Verify
│   │   ├── 📄 users.js                 👥 User management
│   │   ├── 📄 materials.js             📚 Materials CRUD
│   │   ├── 📄 quizzes.js               📝 Quizzes CRUD
│   │   └── 📄 scores.js                📊 Scores CRUD
│   │
│   └── 📄 postman_collection.json      🧪 30+ test cases
│
├── index.html
├── assets/
├── css/
├── js/
└── pages/
```

---

## 📖 Dokumentasi File Berdasarkan Kebutuhan

### 🟢 BELUM SETUP? (WAJIB BACA)
```
1. 00_START_HERE.md
   ↓ (Ikuti step by step)
2. npm install
   ↓ 
3. npm run dev
   ↓
4. Import postman_collection.json
   ↓
5. Start testing!
```

### 🟡 SETUP SUDAH SELESAI? TESTING SEKARANG
```
1. QUICK_START.md (review cepat)
   ↓
2. Buka Postman
   ↓
3. Klik Health Check → Send
   ↓
4. Ikuti test flow
```

### 🔵 BUTUH INFO DETAIL?
```
1. TESTING_GUIDE.md (semua test cases dengan contoh)
2. README.md (API endpoints reference)
3. DOCUMENTATION.md (semua info dalam satu tempat)
```

---

## 🎯 Penjelasan Setiap File

### 📄 **00_START_HERE.md**
- **Untuk:** Yang baru pertama kali
- **Isi:** Step-by-step setup lengkap
- **Waktu:** 15 menit
- **Baca ini DULU!** ⭐

### 📄 **QUICK_START.md**
- **Untuk:** Yang ingin setup cepat
- **Isi:** 3 langkah main, test cepat
- **Waktu:** 5 menit
- **Shortcut untuk yang sudah mengerti**

### 📄 **TESTING_GUIDE.md**
- **Untuk:** Dokumentasi lengkap testing
- **Isi:** Semua test cases + contoh response
- **Waktu:** Reference (baca sesuai kebutuhan)
- **Paling lengkap & detail**

### 📄 **README.md**
- **Untuk:** Dokumentasi API
- **Isi:** Setup server, endpoints, accounts
- **Waktu:** Reference
- **Standar industry README**

### 📄 **DOCUMENTATION.md**
- **Untuk:** Overview semua dokumentasi
- **Isi:** Index, summary, FAQ
- **Waktu:** 10 menit (overview)
- **Helpful navigation**

### 📄 **INDEX.md** (File ini)
- **Untuk:** Struktur folder & file guide
- **Isi:** Daftar file & penjelasan
- **Waktu:** 5 menit
- **Referensi cepat**

---

## 🚀 Kode Backend Files

### 📄 **package.json**
```json
{
  "dependencies": {
    "express": "^4.18.2",      // Web framework
    "cors": "^2.8.5",           // Cross-origin
    "bcryptjs": "^2.4.3",       // Password hashing
    "jsonwebtoken": "^9.0.0",   // JWT auth
    "dotenv": "^16.0.3"         // Env variables
  }
}
```
- **Fungsi:** Daftar semua package/library yang digunakan
- **Dibaca oleh:** `npm install`
- **Jangan ubah** kecuali perlu tambah library

### 📄 **.env**
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
```
- **Fungsi:** Konfigurasi environment
- **Penting:** Jangan commit ke git dengan data sensitif
- **Bisa ubah PORT** jika 5000 sudah dipakai

### 📄 **server.js**
- **Fungsi:** Main server file
- **Isi:** Setup express, middleware, routes
- **Jalankan dengan:** `npm run dev`
- **Jangan ubah** kecuali tahu apa yang dilakukan

### 📄 **middleware/auth.js**
- **Fungsi:** Authentication & authorization
- **Export:** `authMiddleware`, `adminMiddleware`
- **Digunakan oleh:** Routes yang memerlukan auth
- **Verifikasi:** JWT token & check role

### 📄 **routes/auth.js**
- **Endpoints:**
  - `POST /api/auth/register` - Registrasi
  - `POST /api/auth/login` - Login
  - `POST /api/auth/verify` - Verify token

### 📄 **routes/users.js**
- **Endpoints:**
  - `GET /api/users` - List all (admin)
  - `GET /api/users/:id` - Get user
  - `PUT /api/users/:id` - Update user
  - `DELETE /api/users/:id` - Delete (admin)

### 📄 **routes/materials.js**
- **Endpoints:**
  - `GET /api/materials` - List materi
  - `GET /api/materials/:id` - Get materi
  - `POST /api/materials` - Create (admin)
  - `PUT /api/materials/:id` - Update (admin)
  - `DELETE /api/materials/:id` - Delete (admin)

### 📄 **routes/quizzes.js**
- **Endpoints:**
  - `GET /api/quizzes` - List quiz
  - `GET /api/quizzes/:id` - Get quiz
  - `POST /api/quizzes` - Create (admin)
  - `PUT /api/quizzes/:id` - Update (admin)
  - `DELETE /api/quizzes/:id` - Delete (admin)

### 📄 **routes/scores.js**
- **Endpoints:**
  - `GET /api/scores` - List scores (admin)
  - `GET /api/scores/user/:userId` - User scores
  - `GET /api/scores/:id` - Get score
  - `POST /api/scores` - Submit score
  - `PUT /api/scores/:id` - Update (admin)
  - `DELETE /api/scores/:id` - Delete (admin)

---

## 🧪 Testing File

### 📄 **postman_collection.json**
- **Fungsi:** Postman test collection
- **Berisi:** 30+ test cases siap pakai
- **Cara:** Import ke Postman
- **Format:** JSON standard Postman v2.1.0
- **Test Coverage:**
  - ✅ Authentication (6 tests)
  - ✅ Users (7 tests)
  - ✅ Materials (7 tests)
  - ✅ Quizzes (7 tests)
  - ✅ Scores (7 tests)
  - ✅ Error handling (4 tests)

---

## 📊 Tech Stack

| Bagian | Technology | Version |
|--------|-----------|---------|
| Runtime | Node.js | LTS |
| Framework | Express.js | ^4.18.2 |
| Auth | JWT | ^9.0.0 |
| Password | bcryptjs | ^2.4.3 |
| CORS | cors | ^2.8.5 |
| Env | dotenv | ^16.0.3 |
| Testing | Postman | Latest |

---

## 🔄 Request-Response Flow

```
Client (Postman)
    ↓
POST /api/auth/login
    ↓
server.js
    ↓
routes/auth.js
    ↓
Generate JWT Token
    ↓
Return {token, user}
    ↓
Postman menyimpan token di variable
    ↓
Gunakan token untuk request selanjutnya
    ↓
middleware/auth.js
    ↓
Verify token
    ↓
Check user role (admin/student)
    ↓
Process request
    ↓
Return response
```

---

## ✅ Step Setup Lengkap

```
1. Baca 00_START_HERE.md
   ↓
2. npm install
   (Install semua dependencies dari package.json)
   ↓
3. npm run dev
   (Start server dengan auto-reload)
   ↓
4. Import postman_collection.json ke Postman
   ↓
5. Test Health Check
   ↓
6. Login & start testing semua endpoints
```

---

## 🎯 Rekomendasi Membaca

**Hari 1 (Setup):**
- [ ] Baca 00_START_HERE.md
- [ ] Jalankan npm install & npm run dev
- [ ] Import Postman collection
- [ ] Test Health Check endpoint

**Hari 2 (Testing):**
- [ ] Baca QUICK_START.md (review)
- [ ] Test Authentication (6 tests)
- [ ] Test Users (7 tests)
- [ ] Test Materials (7 tests)

**Hari 3 (Deep Dive):**
- [ ] Baca TESTING_GUIDE.md (detail)
- [ ] Test Quizzes (7 tests)
- [ ] Test Scores (7 tests)
- [ ] Test Error Handling (4 tests)

**Hari 4+ (Integration):**
- [ ] Baca README.md (API reference)
- [ ] Integrasikan ke frontend
- [ ] Setup database (production)

---

## 🚀 Quick Commands

```bash
# Navigate ke server folder
cd informatika-learning\server

# Install dependencies
npm install

# Run server dengan auto-reload
npm run dev

# Run server normal
npm start

# View installed packages
npm list
```

---

## 🔑 Penting Untuk Diingat

1. ✅ **Server harus running** untuk test API
2. ✅ **Import collection** sebelum test
3. ✅ **Login dulu** untuk endpoints yang perlu auth
4. ✅ **Token tersimpan otomatis** di Postman variable
5. ✅ **Data di-reset** setiap server restart (normal)
6. ✅ **Port 5000** - bisa diubah di .env jika bentrok

---

## 📞 Quick Reference

| Butuh | Lihat File |
|------|-----------|
| Setup cepat | QUICK_START.md |
| Setup detail | 00_START_HERE.md |
| Test cases detail | TESTING_GUIDE.md |
| API reference | README.md |
| Overview all | DOCUMENTATION.md |
| File structure | INDEX.md (ini) |

---

## ✨ Apa Yang Sudah Siap

✅ Backend API server (Express.js)  
✅ Database dummy (bisa ganti nanti)  
✅ JWT Authentication  
✅ Role-based authorization  
✅ CRUD for Materials  
✅ CRUD for Quizzes  
✅ CRUD for Scores  
✅ 30+ Postman test cases  
✅ Dokumentasi lengkap  

**Semua siap untuk production-ready (dengan beberapa update)**

---

## 🎓 Learning Path

```
Pemula → QUICK_START.md → Setup & Test
         ↓
Intermediate → TESTING_GUIDE.md → Detail testing
         ↓
Advanced → README.md + Code review → Production setup
         ↓
Expert → Custom API modifications → Own features
```

---

## 📈 Next Phase

1. **Testing Phase** (Sekarang)
   - ✅ Test semua endpoint
   - ✅ Validasi response

2. **Integration Phase** (Minggu depan)
   - ✅ Connect ke frontend
   - ✅ Replace localStorage dengan API

3. **Database Phase** (Minggu ke-2)
   - ✅ Setup MongoDB/PostgreSQL
   - ✅ Replace dummy data

4. **Deployment Phase** (Minggu ke-3)
   - ✅ Deploy server
   - ✅ Setup production

---

**Start testing now!** 🚀

Baca **00_START_HERE.md** dan mulai dalam 15 menit!

---

Created: April 18, 2026  
Last Updated: April 18, 2026  
Version: 1.0 - Complete Setup
