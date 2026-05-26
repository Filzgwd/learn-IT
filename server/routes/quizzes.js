const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { pool } = require('../config/db');
const router = express.Router();

const quizSelect = 'SELECT id, name, material_id, path, questions, duration, created_at FROM quizzes';

function mapQuizRow(row) {
  const questionItems = Array.isArray(row.questions) ? row.questions : [];
  return {
    id: row.id,
    name: row.name,
    materialId: row.material_id,
    path: row.path || 'website',
    questions: questionItems.length,
    duration: row.duration,
    questionItems,
    created_at: row.created_at
  };
}

// Get all quizzes
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`${quizSelect} ORDER BY id`);
    res.json({ quizzes: result.rows.map(mapQuizRow) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get quiz by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(`${quizSelect} WHERE id = $1`, [req.params.id]);
    const quiz = result.rows[0];

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json(mapQuizRow(quiz));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create quiz (admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, materialId, path, questions, questionItems, duration } = req.body;
    const items = questionItems || questions || [];

    if (!name || duration === undefined) {
      return res.status(400).json({ message: 'Nama dan durasi wajib diisi' });
    }

    let resolvedMaterialId = materialId || null;
    const quizPath = path || 'website';

    if (!resolvedMaterialId) {
      const materialResult = await pool.query(
        'SELECT id FROM materials WHERE path = $1 ORDER BY id LIMIT 1',
        [quizPath]
      );
      resolvedMaterialId = materialResult.rows[0]?.id || null;
    }

    const result = await pool.query(
      'INSERT INTO quizzes (name, material_id, path, questions, duration) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, material_id, path, questions, duration, created_at',
      [name, resolvedMaterialId, quizPath, items, duration]
    );

    res.status(201).json({ message: 'Quiz created successfully', quiz: mapQuizRow(result.rows[0]) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update quiz (admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, materialId, path, questions, questionItems, duration } = req.body;
    const fields = [];
    const values = [];

    if (name) {
      values.push(name);
      fields.push(`name = $${values.length}`);
    }
    if (materialId !== undefined) {
      values.push(materialId);
      fields.push(`material_id = $${values.length}`);
    }
    if (path) {
      values.push(path);
      fields.push(`path = $${values.length}`);
    }
    if (questions || questionItems) {
      values.push(questionItems || questions);
      fields.push(`questions = $${values.length}`);
    }
    if (duration !== undefined) {
      values.push(duration);
      fields.push(`duration = $${values.length}`);
    }

    if (!fields.length) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    values.push(req.params.id);
    const result = await pool.query(
      `UPDATE quizzes SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING id, name, material_id, path, questions, duration, created_at`,
      values
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json({ message: 'Quiz updated successfully', quiz: mapQuizRow(result.rows[0]) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete quiz (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM quizzes WHERE id = $1 RETURNING id, name, material_id, path, questions, duration, created_at',
      [req.params.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json({ message: 'Quiz deleted successfully', quiz: mapQuizRow(result.rows[0]) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
