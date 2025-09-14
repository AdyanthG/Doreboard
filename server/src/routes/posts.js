import { Router } from 'express';
import db from '../db.js';
import { requireString } from '../utils/validate.js';
import { softSanitize } from '../utils/sanitize.js';

const router = Router();

// GET /api/posts?hashtag=tag
router.get('/', (req, res) => {
  const { hashtag } = req.query;
  const sql = hashtag
    ? `SELECT * FROM posts WHERE content LIKE ? ORDER BY datetime(created_at) DESC`
    : `SELECT * FROM posts ORDER BY datetime(created_at) DESC`;
  const rows = hashtag
    ? db.prepare(sql).all(`%#${hashtag}%`)
    : db.prepare(sql).all();
  res.json(rows);
});

// POST /api/posts  { author, content }
router.post('/', (req, res) => {
  try {
    const author = softSanitize(requireString(req.body.author, 'author', { max: 60 }));
    const content = requireString(req.body.content, 'content', { max: 280 });
    const r = db.prepare(`INSERT INTO posts (author, content) VALUES (?, ?)`).run(author, content);
    const post = db.prepare(`SELECT * FROM posts WHERE id = ?`).get(r.lastInsertRowid);
    res.status(201).json(post);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// POST /api/posts/:id/like
router.post('/:id/like', (req, res) => {
  const id = Number(req.params.id);
  const info = db.prepare(`UPDATE posts SET likes_count = likes_count + 1 WHERE id = ?`).run(id);
  if (!info.changes) return res.status(404).json({ error: 'Post not found' });
  const post = db.prepare(`SELECT * FROM posts WHERE id = ?`).get(id);
  res.json(post);
});

// POST /api/posts/:id/unlike
router.post('/:id/unlike', (req, res) => {
  const id = Number(req.params.id);
  const info = db.prepare(`
    UPDATE posts
    SET likes_count = CASE WHEN likes_count > 0 THEN likes_count - 1 ELSE 0 END
    WHERE id = ?`).run(id);
  if (!info.changes) return res.status(404).json({ error: 'Post not found' });
  const post = db.prepare(`SELECT * FROM posts WHERE id = ?`).get(id);
  res.json(post);
});

export default router;
