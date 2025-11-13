# HireSmart — AI-Assisted Recruitment Prototype

A minimal full-stack prototype designed for an internship submission. It demonstrates a **tech-based recruitment solution** with:
- CSV-based candidate import
- JSON storage (no external DB required)
- Job creation
- Skill-based matching (0–100 score)
- Candidate pipeline status updates
- Clean modern UI (Vite + React + Tailwind)

## 🔧 Stack
- Backend: Node.js + Express, JSON file storage, CSV import (multer + csv-parse)
- Frontend: React (Vite) + TailwindCSS
- No external ATS/DB dependencies

## ▶️ How to Run (Two terminals)

### 1) Backend
```bash
cd backend
npm i
npm run start   # runs on http://localhost:5000
```

### 2) Frontend
```bash
cd ../frontend
npm i
npm run dev     # opens on http://localhost:5173 (proxy to backend)
```

> Tip: Ensure Node 18+ installed.

## 📂 Features to Demo
1. **Import Candidates** — Upload `sample_candidates.csv` from project root.
2. **Create Job** — Title, skills, experience range, location.
3. **Auto-Match** — Select a job from dropdown → view scored candidates.
4. **Pipeline Update** — Change candidate status from table.

## 🧠 Matching Logic
- Jaccard similarity of candidate.skills vs job.skills (80% weight)
- Experience proximity to job range (20% weight)

## 📁 Project Structure
```
HireSmart/
  backend/
    data/                # JSON storage
    routes/              # candidates, jobs
    utils/matching.js    # scoring logic
    server.js            # Express app
  frontend/
    src/
      pages/Dashboard.jsx
      components/*       # Upload, JobForm, List, Match
  sample_candidates.csv
```

## 📝 Notes
- Prototype is self-contained; you can host both services or let backend serve built frontend (optional configuration already added).
- You can extend to real resume parsing, interview scheduling, and analytics as next steps.
```