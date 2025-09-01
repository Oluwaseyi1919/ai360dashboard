import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import Widgets from '@/components/Widgets'

export default function Home(){
  const [showSplash, setShowSplash] = useState(true)
  const [accessKey, setAccessKey] = useState('')
  const [remember, setRemember] = useState(false)
  const [authed, setAuthed] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(()=>{
    const saved = localStorage.getItem('ai360_access_key')
    if(saved) setAccessKey(saved)
    const t = setTimeout(()=>setShowSplash(false), 1600)
    return ()=>clearTimeout(t)
  },[])

  const login = (e)=>{
    e.preventDefault()
    if(accessKey==='777111'){
      if(remember) localStorage.setItem('ai360_access_key', accessKey)
      setAuthed(true)
    }else{
      alert('Invalid access key')
    }
  }

  const logout = ()=>{
    setAuthed(false)
  }

  return (
    <div className="min-h-screen">
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{opacity:0}}
            animate={{opacity:1}}
            exit={{opacity:0}}
            transition={{duration:0.8}}
            className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white z-50"
          >
            <div className="text-4xl font-bold">Welcome to AI 360°</div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showSplash && !authed && (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border">
            <div className="text-center mb-6">
              <div className="text-2xl font-bold">Enter Access Key</div>
              <div className="text-sm text-slate-500 mt-1">Returning users will see their key prefilled if they chose "Remember device".</div>
            </div>
            <form onSubmit={login} className="space-y-4">
              <input value={accessKey} onChange={(e)=>setAccessKey(e.target.value)} placeholder="Access key" type="password" className="w-full p-3 border rounded-lg"/>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)} className="rounded"/>
                Remember device
              </label>
              <button className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium">Submit</button>
            </form>
          </div>
        </div>
      )}

      {!showSplash && authed && (
        <motion.div
          key="dash"
          initial={{opacity:0, y:8}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.4}}
          className="min-h-screen flex flex-col bg-slate-50"
        >
          <Header onLogout={logout}/>
          <div className="flex flex-1 overflow-hidden">
            <Sidebar active={active} setActive={setActive}/>
            <main className="flex-1 p-8 overflow-auto">
              {active==='home' && (
                <section>
                  <div className="mb-6">
                    <div className="text-2xl font-bold">Dashboard</div>
                    <div className="text-sm text-slate-600 mt-1">Overview of your AI 360° activity.</div>
                  </div>
                  <Widgets/>
                  <div className="grid lg:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-2xl border min-h-[220px]">
                      <div className="text-slate-700 font-semibold">Activity</div>
                      <div className="text-sm text-slate-500 mt-2">Events and updates will appear here.</div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border min-h-[220px]">
                      <div className="text-slate-700 font-semibold">Shortcuts</div>
                      <div className="text-sm text-slate-500 mt-2">Quick links to tools.</div>
                    </div>
                  </div>
                </section>
              )}
              {active!=='home' && (
                <div className="bg-white p-8 rounded-2xl border text-slate-600">
                  <div className="text-xl font-semibold mb-2">Coming Soon</div>
                  <div className="text-sm">This section is enabled in your full app; this mock preserves layout and navigation.</div>
                </div>
              )}
            </main>
          </div>
          <footer className="bg-white border-t p-4 text-xs text-slate-500">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div>© {new Date().getFullYear()} AI 360°. All rights reserved.</div>
              <div className="text-right">
                <div className="font-semibold">AI-Powered Tools</div>
                <div className="text-[13px] text-slate-500">Supercharge your sales process</div>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  )
}
