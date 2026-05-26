# 📚 InformatikaKu - API Testing Documentation

Selamat datang! Dokumentasi ini menjelaskan cara melakukan testing API InformatikaKu secara lengkap.

## 📁 File Structure

```
server/
├── package.json                 # Dependencies & scripts
├── .env                        # Environment variables
├── server.js                   # Main server file
├── middleware/
│   └── auth.js                 # JWT & role authentication
├── routes/
│   ├── auth.js                 # Register, Login, Verify
│   ├── users.js                # User management
│   ├── materials.js            # Materials CRUD
│   ├── quizzes.js              # Quizzes CRUD
│   └── scores.js               # Scores CRUD
├── postman_collection.json     # Postman test collection
├── QUICK_START.md              # Quick setup (5 menit)
├── TESTING_GUIDE.md            # Testing guide lengkap
└── README.md                   # API documentation
```

## 🎯 Pilih Dokumentasi Sesuai Kebutuhan

### ⚡ Baru pertama kali? (5 menit)
→ Baca **QUICK_START.md**
- Setup server
- Import Postman
- Test cepat

### 📖 Ingin detail lengkap?
→ Baca **TESTING_GUIDE.md**
- Step-by-step setup
- Semua test cases dengan contoh
- Error handling
- Troubleshooting

### 🔌 Ingin dokumentasi API?
→ Baca **README.md**
- Semua endpoints
- Default accounts
- Environment setup

---

## 🚀 Langsung Setup? (3 Langkah)

```bash
# 1. Install dependencies
cd server
npm install

# 2. Jalankan server
npm run dev

# 3. Buka Postman dan import postman_collection.json
```

Selesai! Server running di `http://localhost:5000` ✅

---

## 🧪 Testing Flow

```
1️⃣ Health Check
   └─ Pastikan server jalan
   
2️⃣ Authentication
   ├─ Register user baru
   ├─ Login admin
   ├─ Login student
   └─ Verify token
   
3️⃣ Users Management
   ├─ Get all users
   ├─ Get user by ID
   ├─ Update profile
   └─ Delete user
   
4️⃣ Materials
   ├─ Get all materials
   ├─ Get material by ID
   ├─ Create material (admin)
   ├─ Update material (admin)
   └─ Delete material (admin)
   
5️⃣ Quizzes
   ├─ Get all quizzes
   ├─ Get quiz by ID
   ├─ Create quiz (admin)
   ├─ Update quiz (admin)
   └─ Delete quiz (admin)
   
6️⃣ Scores
   ├─ Get all scores (admin)
   ├─ Get user scores
   ├─ Submit quiz result
   ├─ Update score (admin)
   └─ Delete score (admin)
   
7️⃣ Error Handling
   ├─ No auth token
   ├─ Invalid token
   ├─ Forbidden access
   └─ Not found endpoints
```

---

## 🔐 Default Accounts

**Admin:**
- Email: `admin@informatika.com`
- Password: `admin123`
- Role: `admin`

**Student 1:**
- Email: `budi@example.com`
- Password: `password123`
- Role: `student`

---

## 📊 API Summary

### **Authentication** (Public)
- `POST /api/auth/register` - Registrasi user
- `POST /api/auth/login` - Login & dapatkan token
- `POST /api/auth/verify` - Verifikasi token valid

### **Users** (Protected)
- `GET /api/users` - List semua (admin only)
- `GET /api/users/:id` - Detail user
- `PUT /api/users/:id` - Update profile
- `DELETE /api/users/:id` - Hapus user (admin only)

### **Materials** (Protected)
- `GET /api/materials` - List materi
- `GET /api/materials/:id` - Detail materi
- `POST /api/materials` - Buat materi (admin only)
- `PUT /api/materials/:id` - Update materi (admin only)
- `DELETE /api/materials/:id` - Hapus materi (admin only)

### **Quizzes** (Protected)
- `GET /api/quizzes` - List quiz
- `GET /api/quizzes/:id` - Detail quiz
- `POST /api/quizzes` - Buat quiz (admin only)
- `PUT /api/quizzes/:id` - Update quiz (admin only)
- `DELETE /api/quizzes/:id` - Hapus quiz (admin only)

### **Scores** (Protected)
- `GET /api/scores` - List scores (admin only)
- `GET /api/scores/user/:userId` - Scores user
- `GET /api/scores/:id` - Detail score
- `POST /api/scores` - Submit score
- `PUT /api/scores/:id` - Update score (admin only)
- `DELETE /api/scores/:id` - Hapus score (admin only)

---

## 📍 Endpoint Base URL

```
http://localhost:5000
```

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Testing:** Postman
- **Environment:** dotenv

---

## 📋 Total Test Cases

✅ **30+ Test Cases** mencakup:
- 6 Authentication tests
- 7 Users tests
- 7 Materials tests
- 7 Quizzes tests
- 7 Scores tests
- 4 Error handling tests

---

## ❓ FAQ

**Q: Bagaimana cara jalankan server?**
A: `npm run dev` dari folder `server`

**Q: Dimana import Postman collection?**
A: File `server/postman_collection.json`

**Q: Bagaimana cara mendapat token?**
A: Login dengan request `POST /api/auth/login`, token otomatis tersimpan

**Q: Apa bedanya admin dan student?**
A: Admin bisa CRUD materi/quiz. Student hanya bisa submit dan lihat nilai sendiri.

**Q: Bagaimana jika port 5000 sudah digunakan?**
A: Edit `.env` ubah `PORT=3000` (atau nomor lain yang belum digunakan)

**Q: Apakah data persistent?**
A: Tidak, data di-reset setiap server restart (gunakan database untuk production)

---

## 🚨 Important Notes

⚠️ **For Development Only**
- Jangan gunakan JWT_SECRET ini di production
- Data tidak persistent (di-reset saat server restart)
- Tidak ada validasi input yang ketat untuk production

✅ **Production Checklist**
- [ ] Gunakan database (MongoDB, PostgreSQL, MySQL)
- [ ] Setup environment variables dengan nilai yang aman
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Add request validation
- [ ] Setup CORS dengan domain spesifik
- [ ] Add logging & monitoring
- [ ] Setup error tracking (Sentry, etc)

---

## 📞 Support

Jika menemukan error:
1. Baca documentation di file `.md`
2. Cek terminal output server
3. Lihat Postman console (red icon)
4. Periksa network tab browser DevTools

---

## 🎓 Learning Resources

- **Express.js Documentation:** https://expressjs.com/
- **JWT Tutorial:** https://jwt.io/introduction
- **REST API Best Practices:** https://restfulapi.net/
- **Postman Learning Center:** https://learning.postman.com/

---

## 📈 Next Steps

Setelah berhasil testing API:

1. ✅ **Frontend Integration** - Connect API ke UI
2. ✅ **Database Setup** - Ganti dummy data dengan database
3. ✅ **Deployment** - Deploy ke server production
4. ✅ **Monitoring** - Setup logging & monitoring

---

**Created with ❤️ for InformatikaKu Platform**

Versi: 1.0.0  
Last Updated: April 18, 2026

---

## 📚 Baca Dokumentasi Lengkap

1. **QUICK_START.md** - Mulai dalam 5 menit
2. **TESTING_GUIDE.md** - Panduan lengkap semua test cases
3. **README.md** - API documentation & setup

Pilih sesuai kebutuhan Anda! 🚀
