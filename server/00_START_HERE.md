# ✅ COMPLETE API Testing Setup - InformatikaKu

Saya telah membuat Backend API lengkap + Postman Collection untuk testing. Berikut adalah apa yang sudah dibuat:

---

## 📦 Files Yang Sudah Dibuat

### **Backend API (Node.js + Express)**
```
server/
├── package.json                     # Dependencies
├── .env                            # Environment config
├── server.js                       # Main server
├── middleware/auth.js              # JWT authentication
└── routes/
    ├── auth.js                     # Auth endpoints
    ├── users.js                    # Users endpoints
    ├── materials.js                # Materials endpoints
    ├── quizzes.js                  # Quizzes endpoints
    └── scores.js                   # Scores endpoints
```

### **Testing & Documentation**
```
server/
├── postman_collection.json         # 30+ test cases siap pakai
├── QUICK_START.md                  # Setup 5 menit
├── TESTING_GUIDE.md                # Panduan lengkap
├── README.md                       # API documentation
└── DOCUMENTATION.md                # Index dokumentasi
```

---

## 🚀 LANGKAH SETUP (YANG PERLU ANDA LAKUKAN)

### Step 1: Install Node.js (Jika Belum)
- Download dari: https://nodejs.org/
- Pilih versi LTS
- Install sampai selesai

### Step 2: Buka Terminal & Masuk ke Folder Server
```bash
cd c:\Users\WINDOWS\Pictures\informatikaku\informatika-learning\server
```

### Step 3: Install Dependencies
```bash
npm install
```

Tunggu sampai selesai. Ini akan install:
- express (web framework)
- cors (cross-origin)
- bcryptjs (password hashing)
- jsonwebtoken (JWT auth)
- dotenv (environment variables)

### Step 4: Jalankan Server
```bash
npm run dev
```

Jika berhasil, Anda akan melihat:
```
🚀 Server running on http://localhost:5000
📚 API Documentation: http://localhost:5000/api
```

**✅ Server sudah siap!**

---

## 📥 Setup Postman Collection

### Step 1: Buka Postman
- Download dari: https://www.postman.com/downloads/ (jika belum ada)
- Buka aplikasi

### Step 2: Import Collection
1. Klik **Import** button (sebelah kiri atas)
2. Pilih **File** tab
3. Browse ke: `c:\Users\WINDOWS\Pictures\informatikaku\informatika-learning\server\postman_collection.json`
4. Klik **Import**

**✅ Collection sudah siap!**

---

## 🧪 Testing Mulai Dari Sini

### Test 1: Health Check
1. Di Postman, klik folder **📌 Environment Setup**
2. Pilih **Health Check**
3. Klik **Send** (atau Ctrl+Enter)
4. Seharusnya dapat response status 200 dengan:
```json
{
  "status": "API Running",
  "timestamp": "..."
}
```

### Test 2: Login Admin
1. Klik folder **🔐 Authentication**
2. Pilih **Login - Admin**
3. Klik **Send**
4. Response akan berisi **token** (akan tersimpan otomatis)

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "namaLengkap": "Administrator",
    "email": "admin@informatika.com",
    "role": "admin"
  }
}
```

### Test 3: Get All Users
1. Klik folder **👥 Users Management**
2. Pilih **Get All Users (Admin Only)**
3. Klik **Send**
4. Response akan berisi list semua users

### Test 4: Get All Materials
1. Klik folder **📚 Materials**
2. Pilih **Get All Materials**
3. Klik **Send**
4. Response akan berisi list semua materi

### Test 5: Login Student
1. Klik folder **🔐 Authentication**
2. Pilih **Login - Student**
3. Klik **Send**
4. Token student akan tersimpan

### Test 6: Submit Quiz Score
1. Klik folder **📊 Scores**
2. Pilih **Submit Quiz Result**
3. Klik **Send**
4. Response akan berisi score yang ter-submit

---

## 🔑 Default Accounts untuk Testing

**Admin Account:**
```
Email: admin@informatika.com
Password: admin123
```

**Student Account:**
```
Email: budi@example.com
Password: password123
```

---

## 📊 Ringkasan Test Cases

| # | Kategori | Request | Expected |
|---|----------|---------|----------|
| 1 | Health | GET /api/health | 200 |
| 2 | Register | POST /api/auth/register | 201 |
| 3 | Login | POST /api/auth/login | 200 + Token |
| 4 | Verify Token | POST /api/auth/verify | 200 |
| 5 | Get Users | GET /api/users | 200 + User List |
| 6 | Get Materials | GET /api/materials | 200 + Materials |
| 7 | Create Material | POST /api/materials | 201 + Material |
| 8 | Update Material | PUT /api/materials/:id | 200 + Updated |
| 9 | Delete Material | DELETE /api/materials/:id | 200 |
| 10 | Get Quizzes | GET /api/quizzes | 200 + Quizzes |
| 11 | Create Quiz | POST /api/quizzes | 201 + Quiz |
| 12 | Get Scores | GET /api/scores | 200 + Scores |
| 13 | Submit Score | POST /api/scores | 201 + Score |
| ... | ... | ... | ... |
| **30+** | **Semua endpoint** | **Sudah siap test** | **✅** |

---

## 📖 Dokumentasi Referensi

Jika perlu informasi lebih detail, baca file ini:

| File | Untuk Apa |
|------|-----------|
| **QUICK_START.md** | Setup cepat dalam 5 menit |
| **TESTING_GUIDE.md** | Panduan lengkap semua test cases |
| **README.md** | Dokumentasi API detail |
| **DOCUMENTATION.md** | Index dokumentasi lengkap |

---

## ✅ Checklist Sebelum Testing

- [ ] Node.js sudah terinstall
- [ ] Di folder `server` sudah jalankan `npm install`
- [ ] `npm run dev` berjalan tanpa error
- [ ] Server running di http://localhost:5000
- [ ] Postman sudah terinstall
- [ ] Collection sudah di-import ke Postman
- [ ] Test health check berhasil
- [ ] Login admin berhasil (token tersimpan)

---

## 🎯 Testing Flow Recommended

Jika ingin test semua fitur secara berurutan:

```
1. Health Check ✅ (pastikan server jalan)
   ↓
2. Register User ✅ (buat user baru)
   ↓
3. Login Admin ✅ (simpan admin token)
   ↓
4. Get All Users ✅ (test auth & admin role)
   ↓
5. Get Materials ✅ (test public endpoint)
   ↓
6. Create Material ✅ (test admin create)
   ↓
7. Get Quizzes ✅ (test read data)
   ↓
8. Create Quiz ✅ (test admin create)
   ↓
9. Login Student ✅ (simpan student token)
   ↓
10. Submit Quiz Score ✅ (test student submit)
    ↓
11. Get User Scores ✅ (test student read)
    ↓
12. Error Tests ✅ (test error handling)
```

---

## 🆘 Jika Ada Masalah

### Server tidak jalan?
```bash
# Pastikan sudah di folder server
cd informatika-learning\server

# Hapus node_modules dan install ulang
rm -r node_modules
npm install

# Jalankan lagi
npm run dev
```

### Port 5000 sudah digunakan?
Edit file `.env`:
```
PORT=3000
```
Kemudian update di Postman base URL menjadi: `http://localhost:3000`

### Postman tidak bisa import collection?
- Pastikan file path benar
- Coba copy-paste isi `postman_collection.json` ke import raw

### Token tidak tersimpan otomatis?
- Pastikan login response status 200
- Cek apakah response ada field `token`
- Baca script di bagian test request

---

## 🎬 Demo Quick Test (Baca Ini!)

Setelah semua setup, jalankan test ini untuk verifikasi:

```
1. Klik Health Check → Send
   Harusnya dapat: {"status": "API Running"}
   
2. Klik Login - Admin → Send
   Harusnya dapat token
   
3. Klik Get All Users → Send
   Harusnya dapat list users
   
4. Klik Create Material → Send (ubah name jika perlu)
   Harusnya berhasil buat material
```

**Jika semua berhasil → Setup Anda berhasil! 🎉**

---

## 🔍 Postman Tips & Tricks

- **Environment Variables**: Lihat `{{VARIABLE_NAME}}` - otomatis diganti
- **Auto-save Token**: Setiap login, token auto-save ke variable
- **Run Collection**: Klik Run untuk test semua request sekaligus
- **Check Console**: Ctrl+Alt+C untuk lihat request/response detail
- **Pre-request Script**: Lihat login request untuk contoh script
- **Test Script**: Lihat di bagian `Tests` tab di request

---

## 📋 API Status

✅ **Semua API endpoint sudah ready:**
- ✅ Authentication (Register, Login, Verify)
- ✅ Users Management (CRUD)
- ✅ Materials (CRUD)
- ✅ Quizzes (CRUD)
- ✅ Scores (CRUD)
- ✅ Error Handling
- ✅ Authorization (Admin vs Student)
- ✅ JWT Token Management

---

## 🚀 Next Steps Setelah Testing

1. **Integrasi ke Frontend**
   - Update JavaScript files untuk panggil API
   - Replace localStorage dengan API calls

2. **Setup Database**
   - Ganti dummy data dengan MongoDB/PostgreSQL
   - Update routes untuk query database

3. **Deployment**
   - Deploy backend ke server (Heroku, Railway, AWS, etc)
   - Update BASE_URL di frontend
   - Setup domain & SSL

4. **Monitoring**
   - Setup logging
   - Setup error tracking (Sentry)
   - Monitor performance

---

## 📞 Need Help?

**Untuk informasi lebih detail:**
1. Baca file `TESTING_GUIDE.md` - Dokumentasi lengkap
2. Baca file `README.md` - API documentation
3. Lihat comments di code files
4. Cek Postman collection requests

---

## ✨ Summary

✅ Anda sekarang punya:
- Backend API lengkap (Node.js + Express)
- 30+ test cases siap pakai (Postman)
- Dokumentasi lengkap (4 file .md)
- Default accounts untuk testing
- Environment variables config
- Error handling tests
- Admin & Student role testing

**Semua sudah siap untuk testing! 🎉**

---

## 📝 Final Checklist

Untuk memulai testing:

```bash
# 1. Terminal/CMD
cd informatika-learning\server

# 2. Install (jika belum)
npm install

# 3. Jalankan server
npm run dev

# 4. Postman: Import postman_collection.json
# 5. Klik Health Check → Send
# 6. Mulai testing! 🚀
```

**Selamat testing! Good luck! 🎊**

---

**Pertanyaan?** Buka file dokumentasi atau lihat comments di code.

Created: April 18, 2026  
Version: 1.0.0 Complete
