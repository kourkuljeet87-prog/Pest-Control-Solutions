import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const distDir = path.resolve(__dirname, 'dist');
const port = Number(process.env.PORT) || 3000;

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { index: 'index.html' }));

  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  app.get('*', (_req, res) => {
    res
      .status(503)
      .send('Build output not found. Please run "npm run build" before starting the server.');
  });
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Bareilly Pest Control server running on port ${port}`);
});
