require('dotenv').config();
const bcrypt = require('bcryptjs');
const { pool, connectDB } = require('../config/db');

const createTables = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      nama_lengkap TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student',
      tgl_daftar TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      quiz_scores JSONB NOT NULL DEFAULT '{}' 
    );

    CREATE TABLE IF NOT EXISTS materials (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      topic TEXT NOT NULL,
      "desc" TEXT NOT NULL,
      content TEXT,
      path TEXT NOT NULL DEFAULT 'website',
      image TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE materials ADD COLUMN IF NOT EXISTS path TEXT NOT NULL DEFAULT 'website';
    ALTER TABLE materials ADD COLUMN IF NOT EXISTS image TEXT DEFAULT '';

    CREATE TABLE IF NOT EXISTS quizzes (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      material_id INTEGER REFERENCES materials(id) ON DELETE SET NULL,
      path TEXT NOT NULL DEFAULT 'website',
      questions JSONB NOT NULL DEFAULT '[]',
      duration INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE quizzes ADD COLUMN IF NOT EXISTS path TEXT NOT NULL DEFAULT 'website';
    ALTER TABLE quizzes ALTER COLUMN material_id DROP NOT NULL;

    CREATE TABLE IF NOT EXISTS scores (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
      score INTEGER NOT NULL,
      total_questions INTEGER NOT NULL DEFAULT 0,
      answered_questions INTEGER NOT NULL DEFAULT 0,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, quiz_id)
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      material_id INTEGER REFERENCES materials(id) ON DELETE CASCADE,
      progress INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, material_id)
    );

    CREATE TABLE IF NOT EXISTS forum_posts (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      author_name TEXT NOT NULL,
      content TEXT NOT NULL,
      replies JSONB NOT NULL DEFAULT '[]',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_scores_user_quiz ON scores (user_id, quiz_id);
  `);

  const adminResult = await pool.query('SELECT id FROM users WHERE email = $1', ['admin@informatika.com']);
  if (adminResult.rows.length === 0) {
    await pool.query(
      'INSERT INTO users (nama_lengkap, email, password, role) VALUES ($1, $2, $3, $4)',
      ['Administrator', 'admin@informatika.com', bcrypt.hashSync('admin123', 10), 'admin']
    );
    console.log('✅ Admin account created: admin@informatika.com / admin123');
  }
};

const init = async () => {
  try {
    await connectDB();
    await createTables();
    console.log('✅ Database initialization complete');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  }
};

init();