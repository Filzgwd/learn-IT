const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { pool } = require('../config/db');
const router = express.Router();

// Get all users (admin only)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT id, nama_lengkap, email, role, tgl_daftar FROM users ORDER BY id');
    res.json({ users: result.rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, nama_lengkap, email, role, tgl_daftar FROM users WHERE id = $1',
      [req.params.id]
    );

    const user = result.rows[0];
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (req.user.role !== 'admin' && req.user.id !== parseInt(req.params.id, 10)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user profile
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (req.user.id !== parseInt(req.params.id, 10) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { namaLengkap } = req.body;
    if (!namaLengkap) {
      return res.status(400).json({ message: 'namaLengkap is required' });
    }

    const result = await pool.query(
      'UPDATE users SET nama_lengkap = $1 WHERE id = $2 RETURNING id, nama_lengkap, email, role, tgl_daftar',
      [namaLengkap, req.params.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User updated successfully', user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete user (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id, nama_lengkap, email', [req.params.id]);

    if (!result.rows.length) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully', user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
