import { useState } from 'react'

export default function JobForm({ onCreated, onPreview }){
  const [title, setTitle] = useState('Full Stack Developer')
  const [skills, setSkills] = useState('react, node, express, mongodb, javascript')
  const [expMin, setExpMin] = useState(1)
  const [expMax, setExpMax] = useState(3)
  const [location, setLocation] = useState('Bengaluru')
  const [description, setDescription] = useState('Build internal tools and dashboards')

  const submit = async (e)=>{
    e.preventDefault()
    const body = {
      title,
      description,
      skills: skills.split(',').map(s=>s.trim()).filter(Boolean),
      exp_min: Number(expMin),
      exp_max: Number(expMax),
      location
    }
    const res = await fetch('/api/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)})
    const data = await res.json()
    onCreated?.(data)
  }

  const preview = async (e)=>{
    e.preventDefault()
    const body = {
      title,
      description,
      skills: skills.split(',').map(s=>s.trim()).filter(Boolean),
      exp_min: Number(expMin),
      exp_max: Number(expMax),
      location
    }
    const res = await fetch('/api/match', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)})
    const data = await res.json()
    onPreview?.(data)
  }

  return (
    <div className="card">
      <h3 className="font-semibold mb-3">Create Job</h3>
      <form onSubmit={submit} className="grid md:grid-cols-2 gap-3">
        <div><label className="label">Title</label><input className="input" value={title} onChange={e=>setTitle(e.target.value)} /></div>
        <div><label className="label">Location</label><input className="input" value={location} onChange={e=>setLocation(e.target.value)} /></div>
        <div><label className="label">Required Skills</label><input className="input" value={skills} onChange={e=>setSkills(e.target.value)} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Exp Min</label><input className="input" type="number" value={expMin} onChange={e=>setExpMin(e.target.value)} /></div>
          <div><label className="label">Exp Max</label><input className="input" type="number" value={expMax} onChange={e=>setExpMax(e.target.value)} /></div>
        </div>
        <div className="md:col-span-2"><label className="label">Description</label><textarea className="input" rows="2" value={description} onChange={e=>setDescription(e.target.value)} /></div>
        <div className="md:col-span-2 flex gap-3">
          <button className="btn">Save Job</button>
          <button className="btn btn-ghost" onClick={preview} type="button">Preview Match</button>
        </div>
      </form>
    </div>
  )
}