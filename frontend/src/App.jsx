import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard.jsx'

function Logo() {
  return (
    <div className="flex items-center gap-2 select-none">
      <svg className="w-8 h-8" viewBox="0 0 38 38" fill="none">
        <path d="M15 5C9.47715 5 5 9.47715 5 15V23C5 28.5228 9.47715 33 15 33H23C28.5228 33 33 28.5228 33 23V15C33 9.47715 28.5228 5 23 5H15Z" className="fill-indigo-600"/>
        <path d="M14 19.2L17.2 22.4L24 15.6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div className="flex items-baseline">
        <span className="text-2xl font-bold tracking-tight">Hire</span>
        <span className="text-2xl font-bold tracking-tight text-indigo-600">Smart</span>
      </div>
    </div>
  )
}

export default function App(){
  const [currentTab, setCurrentTab] = useState('dashboard')
  
  return (
    <div className="min-h-screen">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/50">
        {/* Decorative header elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-1/4 -top-24 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply opacity-20 animate-blob"/>
          <div className="absolute -right-1/4 -top-32 w-96 h-96 bg-sky-100 rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-2000"/>
          <div className="absolute left-1/3 -top-48 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-4000"/>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Logo />
            <nav className="hidden md:flex items-center gap-2">
              <a href="#" className="nav-link active">Dashboard</a>
              <a href="#" className="nav-link">Analytics</a>
              <a href="#" className="nav-link">Settings</a>
              <button className="btn ml-4 group">
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 transition-transform group-hover:rotate-90" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                  </svg>
                  New Job
                </span>
              </button>
            </nav>
          </div>
          
          <div className="mt-4 text-sm text-slate-600 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              <span className="font-medium">AI-assisted hiring ready</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-300"/>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                <path d="M3.5 2A1.5 1.5 0 002 3.5V5c0 1.149.15 2.263.43 3.326a13.022 13.022 0 009.244 9.244c1.063.28 2.177.43 3.326.43h1.5a1.5 1.5 0 001.5-1.5v-1.148a1.5 1.5 0 00-1.175-1.465l-3.223-.716a1.5 1.5 0 00-1.767 1.052l-.267.933c-.117.41-.555.643-.95.48a11.542 11.542 0 01-6.254-6.254c-.163-.395.07-.833.48-.95l.933-.267a1.5 1.5 0 001.052-1.767l-.716-3.223A1.5 1.5 0 004.648 2H3.5zM16.5 4.56l-3.22 3.22a.75.75 0 11-1.06-1.06l3.22-3.22h-2.69a.75.75 0 010-1.5h4.5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0V4.56z" />
              </svg>
              <span className="font-medium">Smart matching active</span>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Dashboard />
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-slate-500">
        <div className="flex items-center justify-center gap-6">
          <a href="#" className="hover:text-slate-700">About</a>
          <a href="#" className="hover:text-slate-700">Documentation</a>
          <a href="#" className="hover:text-slate-700">Privacy</a>
          <a href="#" className="hover:text-slate-700">Terms</a>
        </div>
        <div className="mt-4">
          © {new Date().getFullYear()} HireSmart Prototype · Built with modern tech
        </div>
      </footer>
    </div>
  )
}