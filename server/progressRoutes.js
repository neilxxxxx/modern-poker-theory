import express from 'express';
import { getProgress, saveProgress } from './repositories/progress.js';
import { mergeProgress, normalizeProgress } from './progressRules.js';

export function progressRouter({ db }) {
  const router = express.Router();

  router.get('/', (req, res) => {
    return res.json({ progress: getProgress(db, req.user.id) });
  });

  router.put('/', (req, res) => {
    const server = getProgress(db, req.user.id);
    const merged = mergeProgress(server, normalizeProgress(req.body));
    saveProgress(db, req.user.id, merged);
    return res.json({ progress: getProgress(db, req.user.id) });
  });

  router.post('/migrate', (req, res) => {
    const server = getProgress(db, req.user.id);
    const merged = mergeProgress(server, normalizeProgress(req.body));
    saveProgress(db, req.user.id, merged);
    return res.json({ progress: getProgress(db, req.user.id) });
  });

  return router;
}
