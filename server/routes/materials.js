const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { pool } = require('../config/db');
const router = express.Router();

// Get all materials
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, topic, "desc", content, path, image, created_at FROM materials ORDER BY id');
    res.json({ materials: result.rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get material by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, topic, "desc", content, path, image, created_at FROM materials WHERE id = $1',
      [req.params.id]
    );

    const material = result.rows[0];
    if (!material) {
      return res.status(404).json({ message: 'Material not found' });
    }

    res.json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create material (admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, topic, desc, content, path, image } = req.body;

    if (!name || !topic || !desc) {
      return res.status(400).json({ message: 'Name, topic, and desc are required' });
    }

    const result = await pool.query(
      'INSERT INTO materials (name, topic, "desc", content, path, image) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, name, topic, "desc", content, path, image, created_at',
      [name, topic, desc, content || '', path || 'website', image || '']
    );

    res.status(201).json({
      message: 'Material created successfully',
      material: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update material (admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, topic, desc, content, path, image } = req.body;
    const fields = [];
    const values = [];

    if (name) {
      values.push(name);
      fields.push(`name = $${values.length}`);
    }
    if (topic) {
      values.push(topic);
      fields.push(`topic = $${values.length}`);
    }
    if (desc) {
      values.push(desc);
      fields.push(`"desc" = $${values.length}`);
    }
    if (content !== undefined) {
      values.push(content);
      fields.push(`content = $${values.length}`);
    }
    if (path) {
      values.push(path);
      fields.push(`path = $${values.length}`);
    }
    if (image !== undefined) {
      values.push(image);
      fields.push(`image = $${values.length}`);
    }

    if (!fields.length) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    values.push(req.params.id);
    const result = await pool.query(
      `UPDATE materials SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING id, name, topic, "desc", content, path, image, created_at`,
      values
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Material not found' });
    }

    res.json({ message: 'Material updated successfully', material: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete material (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM materials WHERE id = $1 RETURNING id, name, topic, "desc", content, path, image, created_at',
      [req.params.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Material not found' });
    }

    res.json({ message: 'Material deleted successfully', material: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
