export default function Header({ onLogout }){
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold">AI</div>
        <div>
          <div className="text-lg font-extrabold">AI 360°</div>
          <div className="text-xs text-slate-500">Your Sales, Legal & Client Assistant</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={onLogout} className="text-sm px-3 py-2 rounded-lg bg-white border">Log Out</button>
      </div>
    </header>
  )
}