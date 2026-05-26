const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { namaLengkap, email, password } = req.body;

    if (!namaLengkap || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingUser.rows.length) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const result = await pool.query(
      'INSERT INTO users (nama_lengkap, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, nama_lengkap, email, role',
      [namaLengkap, email, hashedPassword, 'student']
    );

    const user = result.rows[0];
    res.status(201).json({
      message: 'Registration successful',
      user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const userResult = await pool.query(
      'SELECT id, nama_lengkap, email, password, role FROM users WHERE email = $1',
      [email]
    );

    const user = userResult.rows[0];
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, namaLengkap: user.nama_lengkap },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        namaLengkap: user.nama_lengkap,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Verify Token
router.post('/verify', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ valid: true, user: decoded });
  } catch (error) {
    res.status(401).json({ valid: false, message: 'Invalid token' });
  }
});

// Forgot password - cek email terdaftar
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email wajib diisi' });
    }

    const result = await pool.query('SELECT id, email FROM users WHERE email = $1', [email.trim()]);
    if (!result.rows.length) {
      return res.status(404).json({ message: 'Email belum terdaftar' });
    }

    res.json({ message: 'Email ditemukan', email: result.rows[0].email });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reset password
router.post('/reset-password', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan password wajib diisi' });
    }

    if (password.length < 4) {
      return res.status(400).json({ message: 'Password minimal 4 karakter' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const result = await pool.query(
      'UPDATE users SET password = $1 WHERE email = $2 RETURNING id, email',
      [hashedPassword, email.trim()]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Akun tidak ditemukan' });
    }

    res.json({ message: 'Password berhasil diubah' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
