import express from 'express';
import cors from 'cors';
import subscribeRouter from './routes/subscribe.js';
import materialsRouter from './routes/materials.js';

const app = express();
const PORT = 3001;

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:4173'],
}));
app.use(express.json());

app.use('/api/subscribe', subscribeRouter);
app.use('/api/materials', materialsRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`\n  MVP Institute API  →  http://localhost:${PORT}\n`);
});
