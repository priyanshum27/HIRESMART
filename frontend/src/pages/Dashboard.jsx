import { useEffect, useState } from 'react'
import UploadCSV from '../components/UploadCSV.jsx'
import JobForm from '../components/JobForm.jsx'
import CandidateList from '../components/CandidateList.jsx'
import MatchView from '../components/MatchView.jsx'

export default function Dashboard(){
  const [candidates, setCandidates] = useState([])
  const [jobs, setJobs] = useState([])
  const [selectedJob, setSelectedJob] = useState(null)
  const [match, setMatch] = useState(null)

  const loadCandidates = async ()=>{
    const r = await fetch('/api/candidates'); const d = await r.json(); setCandidates(d)
  }
  const loadJobs = async ()=>{
    const r = await fetch('/api/jobs'); const d = await r.json(); setJobs(d)
  }

  useEffect(()=>{ loadCandidates(); loadJobs(); }, [])

  const onCreatedJob = (job)=>{
    setJobs(prev => [job, ...prev])
    setSelectedJob(job.id)
    runMatch(job.id)
  }

  const onPreviewMatch = (data) => {
    // data: { job, results }
    setMatch(data)
    setSelectedJob(null)
  }

  const runMatch = async (jobId)=>{
    setSelectedJob(jobId)
    const r = await fetch(`/api/candidates/match/${jobId}`)
    const d = await r.json()
    setMatch(d)
  }

  const changeStage = async (id, status)=>{
    await fetch(`/api/candidates/${id}/status`, { method: 'PATCH', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ status }) })
    loadCandidates()
  }

  return (
    <div className="grid gap-6">
      <div className="grid md:grid-cols-3 gap-6">
        <UploadCSV onUploaded={loadCandidates} />
        <div className="card md:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Jobs</h3>
            <select className="input w-56" value={selectedJob||''} onChange={e=>runMatch(e.target.value)}>
              <option value="" disabled>Select Job</option>
              {jobs.map(j=>(<option key={j.id} value={j.id}>{j.title}</option>))}
            </select>
          </div>
          <div className="mt-3"><JobForm onCreated={onCreatedJob} onPreview={onPreviewMatch} /></div>
        </div>
      </div>

      <CandidateList items={candidates} onStageChange={changeStage} />
      {match && <MatchView job={match.job} results={match.results} />}
    </div>
  )
}