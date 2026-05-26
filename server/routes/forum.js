const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { pool } = require('../config/db');
const router = express.Router();

function formatTime(date) {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Baru saja';
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  return new Date(date).toLocaleDateString('id-ID');
}

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, user_id, author_name, content, replies, created_at FROM forum_posts ORDER BY created_at DESC'
    );
    const posts = result.rows.map((row) => ({
      id: row.id,
      author: row.author_name,
      time: formatTime(row.created_at),
      text: row.content,
      createdByUser: true,
      replies: Array.isArray(row.replies) ? row.replies : []
    }));
    res.json({ discussions: posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) {
      return res.status(400).json({ message: 'Konten tidak boleh kosong' });
    }

    const authorName = req.user.namaLengkap || req.user.email;
    const result = await pool.query(
      'INSERT INTO forum_posts (user_id, author_name, content) VALUES ($1, $2, $3) RETURNING id, author_name, content, replies, created_at',
      [req.user.id, authorName, text.trim()]
    );

    const row = result.rows[0];
    res.status(201).json({
      discussion: {
        id: row.id,
        author: row.author_name,
        time: 'Baru saja',
        text: row.content,
        createdByUser: true,
        replies: []
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/:id/replies', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) {
      return res.status(400).json({ message: 'Balasan tidak boleh kosong' });
    }

    const postId = parseInt(req.params.id, 10);
    const authorName = req.user.namaLengkap || req.user.email;
    const reply = { author: authorName, text: text.trim(), time: 'Baru saja' };

    const current = await pool.query('SELECT replies FROM forum_posts WHERE id = $1', [postId]);
    if (!current.rows.length) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const replies = [...(current.rows[0].replies || []), reply];
    const result = await pool.query(
      `UPDATE forum_posts SET replies = $1::jsonb WHERE id = $2
       RETURNING id, author_name, content, replies, created_at`,
      [JSON.stringify(replies), postId]
    );

    const row = result.rows[0];
    res.json({
      discussion: {
        id: row.id,
        author: row.author_name,
        time: formatTime(row.created_at),
        text: row.content,
        createdByUser: true,
        replies: row.replies || []
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
