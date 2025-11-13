import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import candidateRoutes from './routes/candidates.js';
import jobRoutes from './routes/jobs.js';
import matchRoutes from './routes/match.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({limit: '5mb'}));

app.get('/', (req, res) => {
  res.json({ ok: true, service: 'HireSmart API' });
});

app.use('/api/candidates', candidateRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/match', matchRoutes);

// Serve frontend in production (optional)
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, '..', 'frontend', 'dist', 'index.html');
  res.sendFile(indexPath, (err)=>{});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`HireSmart API running on http://localhost:${PORT}`));