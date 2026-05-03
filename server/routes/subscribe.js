import { Router } from 'express';
import { db } from '../db.js';

const router = Router();
const EMAIL_RE     = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_BRANCHES = new Set(['general', 'product', 'professional', 'parenting']);

router.post('/', (req, res) => {
  const { email, branch = 'general' } = req.body ?? {};

  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'A valid email address is required.' });
  }
  if (!VALID_BRANCHES.has(branch)) {
    return res.status(400).json({ error: 'Invalid branch.' });
  }

  try {
    const result = db.subscribers.add(email, branch);
    if (result.alreadyExists) {
      return res.status(200).json({ message: "You're already on the list — we'll be in touch!" });
    }
    return res.status(201).json({ message: 'Welcome to MVP Institute! Check your inbox soon.' });
  } catch (err) {
    console.error('[subscribe]', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

export default router;
