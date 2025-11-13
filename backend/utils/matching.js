// Simple skill-based matching (Jaccard + experience proximity)
export function computeMatchScore(candidate, job) {
  const candSkills = new Set(
    (candidate.skills || [])
      .map(s => s.toLowerCase().trim())
      .filter(Boolean)
  );
  const jobSkills = new Set(
    (job.skills || [])
      .map(s => s.toLowerCase().trim())
      .filter(Boolean)
  );

  let intersect = 0;
  for (const s of jobSkills) if (candSkills.has(s)) intersect++;
  const union = new Set([...candSkills, ...jobSkills]).size || 1;
  const jaccard = intersect / union;

  const exp = Number(candidate.experience || 0);
  const min = Number(job.exp_min || 0);
  const max = Number(job.exp_max || min);
  let expScore = 1.0;
  if (exp < min) expScore = Math.max(0, 1 - (min - exp) * 0.2);
  if (exp > max) expScore = Math.max(0, 1 - (exp - max) * 0.1);

  const finalScore = Math.round((0.8 * jaccard + 0.2 * expScore) * 100);
  return finalScore; // 0..100
}