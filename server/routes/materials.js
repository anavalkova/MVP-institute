import { Router } from 'express';
import { db } from '../db.js';

const router = Router();
const VALID_BRANCHES = new Set(['product', 'professional', 'parenting']);
const VALID_TYPES    = new Set(['video', 'pdf', 'article', 'template', 'guide']);
const VALID_ACCESS   = new Set(['free', 'premium']);

router.get('/', (req, res) => {
  const { branch, type, access } = req.query;
  res.json(db.materials.all({
    branch: VALID_BRANCHES.has(branch) ? branch : undefined,
    type:   VALID_TYPES.has(type)      ? type   : undefined,
    access: VALID_ACCESS.has(access)   ? access : undefined,
  }));
});

router.get('/:id', (req, res) => {
  const row = db.materials.get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Material not found.' });
  res.json(row);
});

export default router;
