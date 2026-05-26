const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { pool } = require('../config/db');
const router = express.Router();

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT material_id, progress FROM user_progress WHERE user_id = $1',
      [req.user.id]
    );
    const progress = {};
    result.rows.forEach((row) => {
      progress[row.material_id] = row.progress;
    });
    res.json({ progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:materialId', authMiddleware, async (req, res) => {
  try {
    const materialId = parseInt(req.params.materialId, 10);
    const progress = Math.min(100, Math.max(0, Number(req.body.progress) || 0));

    await pool.query(
      `INSERT INTO user_progress (user_id, material_id, progress)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, material_id)
       DO UPDATE SET progress = EXCLUDED.progress`,
      [req.user.id, materialId, progress]
    );

    res.json({ materialId, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
