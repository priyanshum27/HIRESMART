/**
 * Candidate Management Routes
 * Handles all candidate-related operations including:
 * - Listing all candidates
 * - Adding new candidates
 * - Bulk importing from CSV
 * - Job matching
 * - Status updates
 */

import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import { upload } from '../middleware/upload.js';
import { parseCandidateCSV } from '../parsers/csvParser.js';
import { computeMatchScore } from '../utils/matching.js';

// Setup ES module compatible dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure data file paths
const dataDir = path.join(__dirname, '..', 'data');
const candidateFile = path.join(dataDir, 'candidates.json');
const jobsFile = path.join(dataDir, 'jobs.json');

const router = Router();

// Ensure data directory exists for file storage
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

/**
 * Read JSON data from file with fallback value
 * @param {string} fp - File path to read
 * @param {any} fallback - Default value if file doesn't exist or is invalid
 * @returns {any} Parsed JSON data or fallback value
 */
function readJSON(fp, fallback) {
  try {
    if (!fs.existsSync(fp)) {
      writeJSON(fp, fallback);
      return fallback;
    }
    return JSON.parse(fs.readFileSync(fp, 'utf-8'));
  } catch {
    return fallback;
  }
}

/**
 * Write data to JSON file with pretty formatting
 * @param {string} fp - File path to write to
 * @param {any} data - Data to serialize to JSON
 */
function writeJSON(fp, data) {
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf-8');
}

/**
 * GET /candidates
 * Retrieve all candidates from the system
 */
router.get('/', (req, res) => {
  const candidates = readJSON(candidateFile, []);
  res.json(candidates);
});

/**
 * POST /candidates
 * Add a new candidate manually
 * Creates a new candidate record with provided details or defaults
 */
router.post('/', (req, res) => {
  const body = req.body || {};
  const candidates = readJSON(candidateFile, []);
  
  // Create new candidate with defaults for missing fields
  const candidate = {
    id: uuidv4(),
    name: body.name || '',
    email: body.email || '',
    phone: body.phone || '',
    skills: (body.skills || []).map(s => s.trim()).filter(Boolean),
    experience: Number(body.experience || 0),
    education: body.education || '',
    status: body.status || 'Applied',
    source: body.source || 'Manual'
  };
  
  candidates.push(candidate);
  writeJSON(candidateFile, candidates);
  res.status(201).json(candidate);
});

/**
 * POST /candidates/upload
 * Bulk import candidates from CSV file
 * Adds new candidates while preserving existing ones
 */
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'CSV file required' });
  
  // Parse and merge new candidates with existing ones
  const newCandidates = parseCandidateCSV(req.file.buffer);
  const candidates = readJSON(candidateFile, []);
  const merged = [...newCandidates, ...candidates];
  
  writeJSON(candidateFile, merged);
  res.json({ added: newCandidates.length });
});

/**
 * GET /candidates/match/:jobId
 * Find matching candidates for a specific job
 * Returns candidates ranked by match score
 */
router.get('/match/:jobId', (req, res) => {
  const jobId = req.params.jobId;
  const jobs = readJSON(jobsFile, []);
  const candidates = readJSON(candidateFile, []);
  
  // Find the requested job
  const job = jobs.find(j => j.id === jobId);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  
  // Calculate match scores and sort by score
  const ranked = candidates.map(c => ({
    ...c,
    score: computeMatchScore(c, job)
  })).sort((a, b) => b.score - a.score);
  
  res.json({ job, results: ranked });
});

/**
 * PATCH /candidates/:id/status
 * Update a candidate's status
 * Used for moving candidates through the hiring pipeline
 */
router.patch('/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};
  
  const candidates = readJSON(candidateFile, []);
  const idx = candidates.findIndex(c => c.id === id);
  
  if (idx === -1) return res.status(404).json({ error: 'Candidate not found' });
  
  // Update status if provided, otherwise keep existing
  candidates[idx].status = status || candidates[idx].status;
  writeJSON(candidateFile, candidates);
  
  res.json(candidates[idx]);
});

export default router;