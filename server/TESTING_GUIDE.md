# 📚 Panduan Testing API InformatikaKu dengan Postman

## 🎯 Daftar Isi
1. [Setup Backend Server](#setup-backend-server)
2. [Import Postman Collection](#import-postman-collection)
3. [Test Cases Lengkap](#test-cases-lengkap)
4. [Troubleshooting](#troubleshooting)

---

## ⚙️ Setup Backend Server

### Step 1: Install Node.js
- Download dari: https://nodejs.org/
- Pilih versi LTS (Long Term Support)
- Install sesuai petunjuk

### Step 2: Navigate ke Folder Server
```bash
cd informatika-learning\server
```

### Step 3: Install Dependencies
```bash
npm install
```

Ini akan install semua package yang diperlukan:
- express - Web framework
- cors - Cross-Origin Resource Sharing
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- dotenv - Environment variables

### Step 4: Setup Environment Variables
File `.env` sudah dibuat dengan isi:
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
```

### Step 5: Jalankan Server
```bash
npm run dev
```

Jika berhasil, Anda akan melihat:
```
🚀 Server running on http://localhost:5000
📚 API Documentation: http://localhost:5000/api
```

---

## 📥 Import Postman Collection

### Step 1: Buka Postman
- Download Postman dari: https://www.postman.com/downloads/
- Buka aplikasi Postman

### Step 2: Import Collection
1. Klik **Import** button (di sebelah kiri atas)
2. Pilih **File** tab
3. Browse ke file: `informatika-learning/server/postman_collection.json`
4. Klik **Import**

### Step 3: Setup Environment Variables
Postman sudah ada environment variables default:
- `BASE_URL` = http://localhost:5000
- `ADMIN_TOKEN` = (akan diisi otomatis setelah login)
- `STUDENT_TOKEN` = (akan diisi otomatis setelah login)
- `STUDENT_ID` = 2

Untuk mengubah jika perlu:
1. Klik gear icon ⚙️ di kanan atas
2. Pilih **Environments**
3. Pilih collection environment
4. Edit nilai sesuai kebutuhan

---

## 🧪 Test Cases Lengkap

### 📌 Environment Setup
Jalankan health check terlebih dahulu untuk memastikan server berjalan.

**Endpoint:** `GET /api/health`
**Response Expected:**
```json
{
  "status": "API Running",
  "timestamp": "2026-04-18T..."
}
```

### 🔐 Authentication Tests

#### 1. Register - Student Baru
**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "namaLengkap": "Ahmad Reza",
  "email": "ahmad@example.com",
  "password": "password123"
}
```

**Expected Response (201):**
```json
{
  "message": "Registration successful",
  "user": {
    "id": 3,
    "namaLengkap": "Ahmad Reza",
    "email": "ahmad@example.com",
    "role": "student"
  }
}
```

#### 2. Login - Admin ✅
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "admin@informatika.com",
  "password": "admin123"
}
```

**Expected Response (200):**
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

⚠️ **PENTING:** Token admin akan disimpan otomatis di variable `ADMIN_TOKEN`

#### 3. Login - Student ✅
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "budi@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "namaLengkap": "Budi Santoso",
    "email": "budi@example.com",
    "role": "student"
  }
}
```

#### 4. Login - Invalid Credentials (Error Test)
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "admin@informatika.com",
  "password": "wrongpassword"
}
```

**Expected Response (401):**
```json
{
  "message": "Invalid credentials"
}
```

#### 5. Verify Token
**Endpoint:** `POST /api/auth/verify`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
```

**Expected Response (200):**
```json
{
  "valid": true,
  "user": {
    "id": 1,
    "email": "admin@informatika.com",
    "role": "admin"
  }
}
```

---

### 👥 Users Management Tests

#### 1. Get All Users (Admin Only)
**Endpoint:** `GET /api/users`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
```

**Expected Response (200):**
```json
{
  "users": [
    {
      "id": 1,
      "namaLengkap": "Administrator",
      "email": "admin@informatika.com",
      "role": "admin",
      "tglDaftar": "2026-04-18T...",
      "quizScores": {}
    },
    {
      "id": 2,
      "namaLengkap": "Budi Santoso",
      "email": "budi@example.com",
      "role": "student",
      "tglDaftar": "2026-04-18T...",
      "quizScores": {
        "1": 85,
        "2": 90
      }
    }
  ]
}
```

#### 2. Get User by ID - Own Profile
**Endpoint:** `GET /api/users/{{STUDENT_ID}}`

**Headers:**
```
Authorization: Bearer {{STUDENT_TOKEN}}
```

**Expected Response (200):**
```json
{
  "id": 2,
  "namaLengkap": "Budi Santoso",
  "email": "budi@example.com",
  "role": "student",
  "tglDaftar": "2026-04-18T...",
  "quizScores": {
    "1": 85,
    "2": 90
  }
}
```

#### 3. Update User Profile
**Endpoint:** `PUT /api/users/{{STUDENT_ID}}`

**Headers:**
```
Authorization: Bearer {{STUDENT_TOKEN}}
Content-Type: application/json
```

**Request Body:**
```json
{
  "namaLengkap": "Budi Santoso Updated"
}
```

**Expected Response (200):**
```json
{
  "message": "User updated successfully",
  "user": {
    "id": 2,
    "namaLengkap": "Budi Santoso Updated",
    "email": "budi@example.com"
  }
}
```

---

### 📚 Materials Tests

#### 1. Get All Materials
**Endpoint:** `GET /api/materials`

**Expected Response (200):**
```json
{
  "materials": [
    {
      "id": 1,
      "name": "Pengenalan Informatika",
      "topic": "Dasar",
      "desc": "Materi dasar tentang informatika dan perkembangannya",
      "content": "Informatika adalah ilmu yang mempelajari...",
      "createdAt": "2026-04-18T..."
    },
    {
      "id": 2,
      "name": "HTML Dasar",
      "topic": "Web",
      "desc": "Belajar HTML dari nol hingga mahir",
      "content": "HTML adalah bahasa markup untuk membuat halaman web...",
      "createdAt": "2026-04-18T..."
    }
  ]
}
```

#### 2. Get Material by ID
**Endpoint:** `GET /api/materials/1`

**Expected Response (200):**
```json
{
  "id": 1,
  "name": "Pengenalan Informatika",
  "topic": "Dasar",
  "desc": "Materi dasar tentang informatika dan perkembangannya",
  "content": "Informatika adalah ilmu yang mempelajari...",
  "createdAt": "2026-04-18T..."
}
```

#### 3. Create Material (Admin Only)
**Endpoint:** `POST /api/materials`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "CSS Dasar",
  "topic": "Web Development",
  "desc": "Pelajari CSS untuk styling halaman web",
  "content": "CSS adalah bahasa yang digunakan untuk styling HTML..."
}
```

**Expected Response (201):**
```json
{
  "message": "Material created successfully",
  "material": {
    "id": 3,
    "name": "CSS Dasar",
    "topic": "Web Development",
    "desc": "Pelajari CSS untuk styling halaman web",
    "content": "CSS adalah bahasa yang digunakan untuk styling HTML...",
    "createdAt": "2026-04-18T..."
  }
}
```

#### 4. Update Material (Admin Only)
**Endpoint:** `PUT /api/materials/1`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "HTML & CSS Dasar",
  "topic": "Web Development",
  "desc": "Pelajari HTML dan CSS untuk membuat halaman web"
}
```

**Expected Response (200):**
```json
{
  "message": "Material updated successfully",
  "material": {
    "id": 1,
    "name": "HTML & CSS Dasar",
    "topic": "Web Development",
    "desc": "Pelajari HTML dan CSS untuk membuat halaman web",
    "content": "Informatika adalah ilmu yang mempelajari...",
    "createdAt": "2026-04-18T..."
  }
}
```

#### 5. Delete Material (Admin Only)
**Endpoint:** `DELETE /api/materials/3`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
```

**Expected Response (200):**
```json
{
  "message": "Material deleted successfully",
  "material": {
    "id": 3,
    "name": "CSS Dasar",
    "topic": "Web Development",
    "desc": "Pelajari CSS untuk styling halaman web",
    "content": "CSS adalah bahasa yang digunakan untuk styling HTML...",
    "createdAt": "2026-04-18T..."
  }
}
```

---

### 📝 Quizzes Tests

#### 1. Get All Quizzes
**Endpoint:** `GET /api/quizzes`

**Expected Response (200):**
```json
{
  "quizzes": [
    {
      "id": 1,
      "name": "Quiz Pengenalan Informatika",
      "materialId": 1,
      "questions": [
        {
          "id": 1,
          "question": "Apa itu informatika?",
          "options": ["A. Ilmu komputer", "B. Ilmu matematika", "C. Ilmu fisika", "D. Ilmu biologi"],
          "correctAnswer": "A"
        }
      ],
      "duration": 15,
      "createdAt": "2026-04-18T..."
    }
  ]
}
```

#### 2. Get Quiz by ID
**Endpoint:** `GET /api/quizzes/1`

**Expected Response (200):**
```json
{
  "id": 1,
  "name": "Quiz Pengenalan Informatika",
  "materialId": 1,
  "questions": [
    {
      "id": 1,
      "question": "Apa itu informatika?",
      "options": ["A. Ilmu komputer", "B. Ilmu matematika", "C. Ilmu fisika", "D. Ilmu biologi"],
      "correctAnswer": "A"
    }
  ],
  "duration": 15,
  "createdAt": "2026-04-18T..."
}
```

#### 3. Create Quiz (Admin Only)
**Endpoint:** `POST /api/quizzes`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Quiz JavaScript Dasar",
  "materialId": 4,
  "duration": 30,
  "questions": [
    {
      "id": 1,
      "question": "Apa output dari console.log(2+2)?",
      "options": ["2", "4", "22", "undefined"],
      "correctAnswer": "4"
    }
  ]
}
```

**Expected Response (201):**
```json
{
  "message": "Quiz created successfully",
  "quiz": {
    "id": 3,
    "name": "Quiz JavaScript Dasar",
    "materialId": 4,
    "duration": 30,
    "questions": [...],
    "createdAt": "2026-04-18T..."
  }
}
```

#### 4. Update Quiz (Admin Only)
**Endpoint:** `PUT /api/quizzes/1`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Quiz Pengenalan Informatika - Updated",
  "duration": 20
}
```

**Expected Response (200):**
```json
{
  "message": "Quiz updated successfully",
  "quiz": {
    "id": 1,
    "name": "Quiz Pengenalan Informatika - Updated",
    "materialId": 1,
    "duration": 20,
    "questions": [...],
    "createdAt": "2026-04-18T..."
  }
}
```

#### 5. Delete Quiz (Admin Only)
**Endpoint:** `DELETE /api/quizzes/2`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
```

**Expected Response (200):**
```json
{
  "message": "Quiz deleted successfully",
  "quiz": {
    "id": 2,
    "name": "Quiz HTML Dasar",
    "materialId": 2,
    "duration": 20,
    "questions": [...],
    "createdAt": "2026-04-18T..."
  }
}
```

---

### 📊 Scores Tests

#### 1. Get All Scores (Admin Only)
**Endpoint:** `GET /api/scores`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
```

**Expected Response (200):**
```json
{
  "scores": [
    {
      "id": 1,
      "userId": 2,
      "quizId": 1,
      "score": 85,
      "totalQuestions": 10,
      "answeredQuestions": 10,
      "submittedAt": "2026-04-18T..."
    },
    {
      "id": 2,
      "userId": 2,
      "quizId": 2,
      "score": 90,
      "totalQuestions": 10,
      "answeredQuestions": 10,
      "submittedAt": "2026-04-18T..."
    }
  ]
}
```

#### 2. Get User Scores
**Endpoint:** `GET /api/scores/user/{{STUDENT_ID}}`

**Headers:**
```
Authorization: Bearer {{STUDENT_TOKEN}}
```

**Expected Response (200):**
```json
{
  "scores": [
    {
      "id": 1,
      "userId": 2,
      "quizId": 1,
      "score": 85,
      "totalQuestions": 10,
      "answeredQuestions": 10,
      "submittedAt": "2026-04-18T..."
    },
    {
      "id": 2,
      "userId": 2,
      "quizId": 2,
      "score": 90,
      "totalQuestions": 10,
      "answeredQuestions": 10,
      "submittedAt": "2026-04-18T..."
    }
  ]
}
```

#### 3. Submit Quiz Result
**Endpoint:** `POST /api/scores`

**Headers:**
```
Authorization: Bearer {{STUDENT_TOKEN}}
Content-Type: application/json
```

**Request Body:**
```json
{
  "quizId": 1,
  "score": 95,
  "totalQuestions": 10,
  "answeredQuestions": 10
}
```

**Expected Response (201):**
```json
{
  "message": "Score submitted successfully",
  "score": {
    "id": 3,
    "userId": 2,
    "quizId": 1,
    "score": 95,
    "totalQuestions": 10,
    "answeredQuestions": 10,
    "submittedAt": "2026-04-18T..."
  }
}
```

#### 4. Update Score (Admin Only)
**Endpoint:** `PUT /api/scores/1`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
Content-Type: application/json
```

**Request Body:**
```json
{
  "score": 88
}
```

**Expected Response (200):**
```json
{
  "message": "Score updated successfully",
  "score": {
    "id": 1,
    "userId": 2,
    "quizId": 1,
    "score": 88,
    "totalQuestions": 10,
    "answeredQuestions": 10,
    "submittedAt": "2026-04-18T..."
  }
}
```

#### 5. Delete Score (Admin Only)
**Endpoint:** `DELETE /api/scores/2`

**Headers:**
```
Authorization: Bearer {{ADMIN_TOKEN}}
```

**Expected Response (200):**
```json
{
  "message": "Score deleted successfully",
  "score": {
    "id": 2,
    "userId": 2,
    "quizId": 2,
    "score": 90,
    "totalQuestions": 10,
    "answeredQuestions": 10,
    "submittedAt": "2026-04-18T..."
  }
}
```

---

### 🔒 Error Handling Tests

#### 1. No Token (401)
```json
{
  "message": "No token provided"
}
```

#### 2. Invalid Token (401)
```json
{
  "message": "Invalid token"
}
```

#### 3. Student Tries Admin Endpoint (403)
```json
{
  "message": "Admin access required"
}
```

#### 4. Not Found (404)
```json
{
  "message": "Route not found"
}
```

---

## 🚀 Testing Flow Recommendations

### Urutan Optimal Testing:

1. **Health Check** → Pastikan server berjalan
2. **Auth Tests** → Login admin & student
3. **Materials Tests** → Create, read, update, delete materi
4. **Quizzes Tests** → Create, read, update, delete quiz
5. **Scores Tests** → Submit, read, update scores
6. **Error Tests** → Pastikan error handling bekerja

### Batch Testing di Postman:

1. Klik nama collection **InformatikaKu API**
2. Klik **Run** button (atau tekan Ctrl+Alt+R)
3. Pilih **Start Run**
4. Semua test akan dijalankan otomatis

---

## 🐛 Troubleshooting

### Server tidak berjalan
```bash
# Pastikan sudah di folder server
cd informatika-learning\server

# Pastikan sudah install dependencies
npm install

# Jalankan server
npm run dev
```

### Port 5000 sudah digunakan
Edit `.env`:
```
PORT=3000
```
Dan update di Postman:
```
BASE_URL = http://localhost:3000
```

### Token tidak tersimpan otomatis
- Pastikan request login berhasil (status 200)
- Response harus ada field `token`
- Cek script pada request "Login - Admin" atau "Login - Student"

### CORS Error
Pastikan server sudah menjalankan middleware CORS (sudah ada di code)

### JWT Token Expired
Set di `.env`:
```
JWT_EXPIRE=7d
```

---

## 📖 Referensi Tambahan

- Express.js: https://expressjs.com/
- JWT: https://jwt.io/
- Postman: https://www.postman.com/
- REST API Best Practices: https://restfulapi.net/

---

## ✅ Checklist Setup

- [ ] Node.js terinstall
- [ ] Folder server sudah buat
- [ ] `npm install` sudah dijalankan
- [ ] `.env` sudah dikonfigurasi
- [ ] Server running di http://localhost:5000
- [ ] Postman terinstall
- [ ] Collection sudah di-import ke Postman
- [ ] Health check endpoint berjalan
- [ ] Login test berhasil
- [ ] Token tersimpan otomatis

Selamat! Sekarang Anda siap untuk melakukan testing API lengkap! 🎉
