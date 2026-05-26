# ⚡ Quick Start Guide - API Testing InformatikaKu

## 🚀 5 Menit Setup

### 1. **Buka Terminal** dan masuk ke folder server
```bash
cd informatika-learning\server
```

### 2. **Install Dependencies**
```bash
npm install
```

### 3. **Jalankan Server**
```bash
npm run dev
```

Anda akan melihat:
```
🚀 Server running on http://localhost:5000
```

---

## 📥 Import ke Postman

1. Buka **Postman** → Klik **Import**
2. Browse ke file: `informatika-learning/server/postman_collection.json`
3. Klik **Import** ✅

---

## 🧪 Quick Test

### Test 1: Health Check
- Klik folder **📌 Environment Setup**
- Pilih request **Health Check**
- Klik **Send** ✅

### Test 2: Login Admin
- Klik folder **🔐 Authentication**
- Pilih request **Login - Admin**
- Klik **Send** ✅
- Token akan tersimpan otomatis!

### Test 3: Get All Materials
- Klik folder **📚 Materials**
- Pilih request **Get All Materials**
- Klik **Send** ✅

### Test 4: Submit Quiz Score
- Klik folder **📊 Scores**
- Pilih request **Submit Quiz Result**
- Klik **Send** ✅

---

## 🔑 Default Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@informatika.com | admin123 |
| Student | budi@example.com | password123 |

---

## 📋 Test Cases Summary

| Category | Method | Endpoint | Auth | Status |
|----------|--------|----------|------|--------|
| **Health** | GET | /api/health | No | ✅ |
| **Register** | POST | /api/auth/register | No | ✅ |
| **Login** | POST | /api/auth/login | No | ✅ |
| **Verify Token** | POST | /api/auth/verify | Yes | ✅ |
| **Get Users** | GET | /api/users | Admin | ✅ |
| **Get Materials** | GET | /api/materials | No | ✅ |
| **Create Material** | POST | /api/materials | Admin | ✅ |
| **Get Quizzes** | GET | /api/quizzes | No | ✅ |
| **Create Quiz** | POST | /api/quizzes | Admin | ✅ |
| **Submit Score** | POST | /api/scores | Student | ✅ |
| **Get Scores** | GET | /api/scores | Admin | ✅ |

---

## 🎯 Test Path Recommended

Jika Anda ingin test semua fitur secara berurutan:

```
1. Health Check ✅
   ↓
2. Login Admin ✅
   ↓
3. Get All Users ✅
   ↓
4. Get All Materials ✅
   ↓
5. Create Material (Admin) ✅
   ↓
6. Get All Quizzes ✅
   ↓
7. Create Quiz (Admin) ✅
   ↓
8. Login Student ✅
   ↓
9. Submit Quiz Result (Student) ✅
   ↓
10. Get User Scores (Student) ✅
```

---

## 🔒 Authorization Header

Semua request yang memerlukan auth, gunakan format:

```
Authorization: Bearer {{ADMIN_TOKEN}}
atau
Authorization: Bearer {{STUDENT_TOKEN}}
```

Token akan otomatis tersimpan di variable Postman setelah login.

---

## ✅ Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Server tidak jalan | Pastikan di folder `server` dan run `npm install` terlebih dahulu |
| Port 5000 sudah digunakan | Edit `.env` ubah `PORT=3000` dan update `BASE_URL` di Postman |
| Token tidak terisi otomatis | Pastikan login response berhasil (status 200) dan ada field `token` |
| CORS Error | Pastikan server running dan gunakan `http://localhost:5000` |
| Postman tidak menemukan file | Pastikan path benar: `server/postman_collection.json` |

---

## 📊 Response Codes

- **200** - OK (Request berhasil)
- **201** - Created (Resource berhasil dibuat)
- **400** - Bad Request (Data tidak valid)
- **401** - Unauthorized (Tidak ada token atau token salah)
- **403** - Forbidden (Tidak punya permission - bukan admin)
- **404** - Not Found (Resource tidak ditemukan)
- **500** - Server Error

---

## 🚨 Testing Tips

1. **Selalu login dulu** sebelum test endpoint yang memerlukan auth
2. **Perhatikan Response Status Code** - pastikan sesuai expected
3. **Lihat Response Body** - untuk melihat pesan error atau success
4. **Gunakan Environment Variables** - jangan hardcode token
5. **Test Error Cases** - pastikan error handling bekerja dengan baik

---

## 📚 Dokumentasi Lengkap

Untuk dokumentasi lebih detail, buka file:
- `TESTING_GUIDE.md` - Panduan testing lengkap dengan contoh response
- `README.md` - Dokumentasi API
- `server.js` - Main server file
- `routes/` - Semua endpoint routes

---

## 💡 Next Steps

✅ Setelah testing berhasil:
1. Integrasikan API ke Frontend
2. Update request di JavaScript files
3. Replace localStorage dengan API calls
4. Deploy ke server production

---

**Good Luck! Happy Testing! 🎉**

Untuk pertanyaan: Buka file dokumentasi atau lihat comments di code.
