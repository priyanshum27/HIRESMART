import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { computeMatchScore } from '../utils/matching.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '..', 'data');
const candidateFile = path.join(dataDir, 'candidates.json');
const jobsFile = path.join(dataDir, 'jobs.json');

const router = Router();

function readJSON(fp, fallback) {
  try { return JSON.parse(fs.readFileSync(fp, 'utf-8')); } catch { return fallback; }
}

// POST /api/match - preview matching for an ad-hoc job payload
router.post('/', (req, res) => {
  const job = req.body || {};
  const candidates = readJSON(candidateFile, []);
  const ranked = candidates.map(c => ({ ...c, score: computeMatchScore(c, job) })).sort((a,b)=>b.score-a.score);
  res.json({ job, results: ranked });
});

// GET /api/match/job/:jobId - match existing job by id
router.get('/job/:jobId', (req, res) => {
  const jobId = req.params.jobId;
  const jobs = readJSON(jobsFile, []);
  const candidates = readJSON(candidateFile, []);
  const job = jobs.find(j=>j.id===jobId);
  if(!job) return res.status(404).json({ error: 'Job not found' });
  const ranked = candidates.map(c => ({ ...c, score: computeMatchScore(c, job) })).sort((a,b)=>b.score-a.score);
  res.json({ job, results: ranked });
});

export default router;
