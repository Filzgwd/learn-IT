<<<<<<< HEAD
# InformatikaKu API Server

API Backend untuk Platform Pembelajaran Informatika

## 🚀 Cara Menggunakan

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Setup Environment Variables
Edit file `.env`:
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

### 3. Start Server
```bash
npm run dev    # Development mode (dengan auto-reload)
npm start      # Production mode
```

Server akan berjalan di: `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Registrasi user baru
- `POST /api/auth/login` - Login dan dapatkan token
- `POST /api/auth/verify` - Verifikasi token

### Users
- `GET /api/users` - Get semua user (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update profile user
- `DELETE /api/users/:id` - Delete user (admin only)

### Materials (Materi)
- `GET /api/materials` - Get semua materi
- `GET /api/materials/:id` - Get materi by ID
- `POST /api/materials` - Create materi (admin only)
- `PUT /api/materials/:id` - Update materi (admin only)
- `DELETE /api/materials/:id` - Delete materi (admin only)

### Quizzes (Quiz)
- `GET /api/quizzes` - Get semua quiz
- `GET /api/quizzes/:id` - Get quiz by ID
- `POST /api/quizzes` - Create quiz (admin only)
- `PUT /api/quizzes/:id` - Update quiz (admin only)
- `DELETE /api/quizzes/:id` - Delete quiz (admin only)

### Scores (Nilai)
- `GET /api/scores` - Get semua scores (admin only)
- `GET /api/scores/user/:userId` - Get scores user tertentu
- `GET /api/scores/:id` - Get score by ID
- `POST /api/scores` - Submit quiz score
- `PUT /api/scores/:id` - Update score (admin only)
- `DELETE /api/scores/:id` - Delete score (admin only)

## 🔐 Authentication

Gunakan Bearer Token di header:
```
Authorization: Bearer <token>
```

## 👤 Default Accounts

**Admin:**
- Email: `admin@informatika.com`
- Password: `admin123`

**Student:**
- Email: `budi@example.com`
- Password: `password123`

## 📋 Testing dengan Postman

Import file: `postman_collection.json` ke Postman untuk test semua endpoint.
=======
# LearnIt
>>>>>>> a9732f807b6f952e3c7e468e43af6848fdfca98c
