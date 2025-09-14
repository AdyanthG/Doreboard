import { Router } from 'express';
import db from '../db.js';
import { requireString } from '../utils/validate.js';
import { softSanitize } from '../utils/sanitize.js';

const router = Router({ mergeParams: true });

// GET /api/posts/:id/comments
router.get('/', (req, res) => {
  const postId = Number(req.params.id);
  const post = db.prepare(`SELECT id FROM posts WHERE id = ?`).get(postId);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const rows = db.prepare(`SELECT * FROM comments WHERE post_id = ? ORDER BY datetime(created_at) ASC`).all(postId);
  res.json(rows);
});

// POST /api/posts/:id/comments  { author, content }
router.post('/', (req, res) => {
  try {
    const postId = Number(req.params.id);
    const post = db.prepare(`SELECT id FROM posts WHERE id = ?`).get(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const author = softSanitize(requireString(req.body.author, 'author', { max: 60 }));
    const content = requireString(req.body.content, 'content', { max: 200 });

    const r = db.prepare(`INSERT INTO comments (post_id, author, content) VALUES (?, ?, ?)`)
      .run(postId, author, content);
    const row = db.prepare(`SELECT * FROM comments WHERE id = ?`).get(r.lastInsertRowid);
    res.status(201).json(row);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// PATCH /api/posts/:id/comments/:commentId  { content }
router.patch('/:commentId', (req, res) => {
  const commentId = Number(req.params.commentId);
  const content = requireString(req.body.content, 'content', { max: 200 });
  const info = db.prepare(`UPDATE comments SET content = ? WHERE id = ?`).run(content, commentId);
  if (!info.changes) return res.status(404).json({ error: 'Comment not found' });
  const row = db.prepare(`SELECT * FROM comments WHERE id = ?`).get(commentId);
  res.json(row);
});

// DELETE /api/posts/:id/comments/:commentId
router.delete('/:commentId', (req, res) => {
  const commentId = Number(req.params.commentId);
  const info = db.prepare(`DELETE FROM comments WHERE id = ?`).run(commentId);
  if (!info.changes) return res.status(404).json({ error: 'Comment not found' });
  res.status(204).end();
});

export default router;
