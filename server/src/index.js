import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import postsRouter from './routes/posts.js';
import commentsRouter from './routes/comments.js';
import analyticsRouter from './routes/analytics.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_, res) => res.json({ ok: true }));

app.use('/api/posts', postsRouter);
app.use('/api/posts/:id/comments', (req, res, next) => commentsRouter(req, res, next));
app.use('/api/analytics', analyticsRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

app.listen(PORT, () => console.log(`API http://localhost:${PORT}`));
