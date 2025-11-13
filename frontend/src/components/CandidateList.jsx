/**
 * CandidateList Component
 * Displays a list of candidates in a table format with status management
 * Shows an empty state with action buttons when no candidates are present
 * 
 * @param {Object[]} items - Array of candidate objects
 * @param {Function} onStageChange - Callback function when candidate status changes
 */
export default function CandidateList({ items = [], onStageChange }) {
  // Available stages for candidate progression
  const stages = ['Applied', 'Shortlisted', 'Interviewed', 'Hired']
  
  // Show empty state when no candidates are present
  if (items.length === 0) {
    return (
      <div className="card">
        {/* Header section */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Candidates</h3>
          <span className="badge bg-slate-100 text-slate-700">No candidates yet</span>
        </div>

        {/* Empty state content */}
        <div className="py-12 text-center">
          {/* User icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>

          {/* Empty state message */}
          <h3 className="text-lg font-medium text-slate-900 mb-1">No candidates found</h3>
          <p className="text-slate-500 mb-6">Upload a CSV file with candidate details or add candidates manually to get started.</p>

          {/* Action buttons */}
          <div className="flex items-center justify-center gap-4">
            <button className="btn-ghost px-4 py-2 text-sm" onClick={() => document.getElementById('csvUpload')?.click()}>
              Upload CSV
            </button>
            <button className="btn px-4 py-2 text-sm">
              Add Candidate
            </button>
          </div>
        </div>
      </div>
    )
  }
  
  // Render candidate table when items are present
  return (
    <div className="card">
      {/* Table header with total count */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Candidates</h3>
        <span className="badge">{items.length} total</span>
      </div>

      {/* Scrollable table container */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {/* Table column headers */}
          <thead className="text-left text-slate-500">
            <tr>
              <th className="py-2">Name</th>
              <th>Skills</th>
              <th>Exp</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          {/* Table body with candidate rows */}
          <tbody>
            {items.map(c => (
              <tr key={c.id} className="border-t hover:bg-slate-50">
                {/* Name and email */}
                <td className="py-2">
                  {c.name}
                  <div className="text-xs text-slate-500">{c.email}</div>
                </td>
                {/* Skills list (limited to 6) */}
                <td className="py-2">{(c.skills||[]).slice(0,6).join(', ')}</td>
                {/* Years of experience */}
                <td className="py-2">{c.experience} yrs</td>
                {/* Current status badge */}
                <td className="py-2"><span className="badge">{c.status}</span></td>
                {/* Status change dropdown */}
                <td className="py-2">
                  <select 
                    className="input" 
                    defaultValue={c.status} 
                    onChange={e => onStageChange?.(c.id, e.target.value)}
                  >
                    {stages.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}