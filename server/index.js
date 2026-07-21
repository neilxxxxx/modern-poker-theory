import express from 'express';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { authRouter, meRoute, requireAuth } from './auth.js';
import { loadConfig } from './config.js';
import { progressRouter } from './progressRoutes.js';
import { openDatabase } from './db.js';

export function createApp({ db, config }) {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  const auth = requireAuth({ db, config });
  app.use('/api/auth', authRouter({ db, config }));
  app.get('/api/me', auth, meRoute);
  app.use('/api/me/progress', auth, progressRouter({ db, config }));

  const distPath = resolve('dist');
  if (existsSync(distPath)) {
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      return res.sendFile(resolve(distPath, 'index.html'));
    });
  }

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const config = loadConfig();
  const db = openDatabase(config);
  const app = createApp({ db, config });
  app.listen(config.port, () => {
    console.log(`MPT Academy listening on http://127.0.0.1:${config.port}`);
  });
}
