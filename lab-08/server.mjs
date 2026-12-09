import express from 'express';
import { createServer } from 'vite';
import { registerRoutes } from './api.mjs';

const app = express();
app.use(express.json({ limit: '16kb' }));
registerRoutes(app);

if (process.argv.includes('--production')) {
  app.use(express.static('dist'));
  app.get('/{*path}', (_req, res) => res.sendFile('index.html', { root: 'dist' }));
} else {
  const vite = await createServer({ server: { middlewareMode: true, fs: { deny: ['**/.env*', '**/.git/**', '**/*.{crt,pem}', '**/links.json*'] } } });
  app.use(vite.middlewares);
}

app.listen(Number(process.env.PORT || 5173), '0.0.0.0');

