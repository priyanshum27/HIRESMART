import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '..', 'data');
const jobsFile = path.join(dataDir, 'jobs.json');

const router = Router();

function readJSON(fp, fallback) {
  try {
    return JSON.parse(fs.readFileSync(fp, 'utf-8'));
  } catch {
    return fallback;
  }
}
function writeJSON(fp, data) {
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf-8');
}

router.get('/', (req, res) => {
  const jobs = readJSON(jobsFile, []);
  res.json(jobs);
});

router.post('/', (req, res) => {
  const b = req.body || {};
  const jobs = readJSON(jobsFile, []);
  const job = {
    id: uuidv4(),
    title: b.title || '',
    description: b.description || '',
    skills: (b.skills || []).map(s => s.trim()).filter(Boolean),
    exp_min: Number(b.exp_min || 0),
    exp_max: Number(b.exp_max || 0),
    location: b.location || 'Remote',
    created_at: new Date().toISOString()
  };
  jobs.push(job);
  writeJSON(jobsFile, jobs);
  res.status(201).json(job);
});

export default router;