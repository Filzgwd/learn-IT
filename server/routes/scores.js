const express = require('express');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const { pool } = require('../config/db');
const router = express.Router();

// Get current user scores
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT s.id, s.user_id, s.quiz_id, s.score, s.total_questions, s.answered_questions, s.submitted_at,
              q.name AS quiz_name, q.path AS quiz_path
       FROM scores s
       LEFT JOIN quizzes q ON q.id = s.quiz_id
       WHERE s.user_id = $1
       ORDER BY s.submitted_at DESC`,
      [req.user.id]
    );
    res.json({ scores: result.rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all scores (admin only)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, user_id, quiz_id, score, total_questions, answered_questions, submitted_at FROM scores ORDER BY id'
    );
    res.json({ scores: result.rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user scores
router.get('/user/:userId', authMiddleware, async (req, res) => {
  try {
    const userId = parseInt(req.params.userId, 10);

    if (req.user.role !== 'admin' && req.user.id !== userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const result = await pool.query(
      'SELECT id, user_id, quiz_id, score, total_questions, answered_questions, submitted_at FROM scores WHERE user_id = $1 ORDER BY submitted_at DESC',
      [userId]
    );

    res.json({ scores: result.rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get score by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, user_id, quiz_id, score, total_questions, answered_questions, submitted_at FROM scores WHERE id = $1',
      [req.params.id]
    );

    const score = result.rows[0];
    if (!score) {
      return res.status(404).json({ message: 'Score not found' });
    }

    if (req.user.role !== 'admin' && req.user.id !== score.user_id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(score);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit quiz result (authenticated users)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { quizId, score, totalQuestions, answeredQuestions } = req.body;

    if (quizId === undefined || score === undefined) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    const result = await pool.query(
      `INSERT INTO scores (user_id, quiz_id, score, total_questions, answered_questions)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id, quiz_id)
       DO UPDATE SET
         score = EXCLUDED.score,
         total_questions = EXCLUDED.total_questions,
         answered_questions = EXCLUDED.answered_questions,
         submitted_at = NOW()
       RETURNING id, user_id, quiz_id, score, total_questions, answered_questions, submitted_at`,
      [
        req.user.id,
        quizId,
        score,
        totalQuestions || 10,
        answeredQuestions || totalQuestions || 10
      ]
    );

    res.status(201).json({ message: 'Score submitted successfully', score: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update score (admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { score, totalQuestions, answeredQuestions } = req.body;
    const fields = [];
    const values = [];

    if (score !== undefined) {
      values.push(score);
      fields.push(`score = $${values.length}`);
    }
    if (totalQuestions !== undefined) {
      values.push(totalQuestions);
      fields.push(`total_questions = $${values.length}`);
    }
    if (answeredQuestions !== undefined) {
      values.push(answeredQuestions);
      fields.push(`answered_questions = $${values.length}`);
    }

    if (!fields.length) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    values.push(req.params.id);
    const result = await pool.query(
      `UPDATE scores SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING id, user_id, quiz_id, score, total_questions, answered_questions, submitted_at`,
      values
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Score not found' });
    }

    res.json({ message: 'Score updated successfully', score: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete score (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM scores WHERE id = $1 RETURNING id, user_id, quiz_id, score, total_questions, answered_questions, submitted_at',
      [req.params.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Score not found' });
    }

    res.json({ message: 'Score deleted successfully', score: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
