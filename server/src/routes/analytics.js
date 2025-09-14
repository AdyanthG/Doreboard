import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/analytics/trending?limit=5
router.get('/trending', (req, res) => {
  const limit = Math.max(1, Math.min(20, Number(req.query.limit) || 5));
  const rows = db.prepare(`SELECT content FROM posts ORDER BY datetime(created_at) DESC LIMIT 200`).all();

  const counts = new Map();
  for (const { content } of rows) {
    const tags = content.match(/\#[a-zA-Z0-9_]+/g) || [];
    for (let t of tags) {
      t = t.toLowerCase().slice(1);
      counts.set(t, (counts.get(t) || 0) + 1);
    }
  }
  const top = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag, count]) => ({ tag, count }));

  res.json(top);
});

export default router;
