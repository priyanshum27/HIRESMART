import { parse } from 'csv-parse/sync';
import { v4 as uuidv4 } from 'uuid';

export function parseCandidateCSV(buffer) {
  const text = buffer.toString('utf-8');
  const rows = parse(text, { columns: true, skip_empty_lines: true, trim: true });
  const candidates = rows.map(r => ({
    id: uuidv4(),
    name: r.name || r.fullname || r['full name'] || '',
    email: r.email || '',
    phone: r.phone || r.mobile || '',
    skills: (r.skills || '').split(',').map(s => s.trim()).filter(Boolean),
    experience: Number(r.experience || r.years || 0),
    education: r.education || '',
    status: 'Applied',
    source: r.source || 'CSV'
  }));
  return candidates;
}