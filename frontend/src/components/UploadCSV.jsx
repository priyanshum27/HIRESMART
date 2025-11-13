import { useState } from 'react'

export default function UploadCSV({ onUploaded }){
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')

  const submit = async (e)=>{
    e.preventDefault()
    if(!file) return
    setLoading(true)
    setMsg('')
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/candidates/upload', { method: 'POST', body: fd })
    const data = await res.json()
    setLoading(false)
    if(data?.added >= 0){ 
      setMsg(`Imported ${data.added} candidates`) 
      onUploaded?.()
    } else {
      setMsg('Upload failed')
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Import Candidates (CSV)</h3>
        <a className="text-xs underline" href="https://gist.githubusercontent.com/anonymous/7a6a887f/raw/sample.csv" target="_blank" rel="noreferrer">CSV Format</a>
      </div>
      <form onSubmit={submit} className="space-y-3">
        <input type="file" accept=".csv" onChange={e=>setFile(e.target.files?.[0])} className="input" />
        <button disabled={loading || !file} className="btn">{loading? 'Uploading...' : 'Upload CSV'}</button>
        {msg && <div className="text-sm text-slate-600">{msg}</div>}
        <p className="text-xs text-slate-500">CSV headers: name,email,phone,skills,experience,education,source</p>
      </form>
    </div>
  )
}