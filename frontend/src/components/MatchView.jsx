export default function MatchView({ job, results = [] }){
  if(!job) return null
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Match Results — {job.title}</h3>
        <span className="badge">{results.length} candidates</span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {results.map(r=>(
          <div key={r.id} className="border rounded-xl p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{r.name}</div>
                <div className="text-xs text-slate-500">{(r.skills||[]).slice(0,6).join(', ')}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">{r.score}<span className="text-sm">/100</span></div>
                <div className="text-xs text-slate-500">{r.experience} yrs</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}