import { LayoutDashboard, Users, Mic, FileText, Mail, Bot, Sparkles } from "lucide-react";

export default function Sidebar({ active, setActive }){
  const items = [
    {key:"home", label:"Dashboard", icon: LayoutDashboard},
    {key:"client-intel", label:"Client Intel", icon: Users},
    {key:"meeting-memory", label:"Meeting Memory", icon: Mic},
    {key:"contracts", label:"Contract Analyzer", icon: FileText},
    {key:"sales", label:"Sales Automation", icon: Mail},
    {key:"chatbot", label:"Chatbot Builder", icon: Bot},
    {key:"voice", label:"Voice Assistant", icon: Sparkles},
  ];
  return (
    <aside className="w-72 bg-white border-r p-6 flex flex-col">
      <nav className="flex-1 space-y-2">
        {items.map(({key,label,icon:Icon})=>(
          <button key={key} onClick={()=>setActive(key)} className={`w-full text-left px-3 py-3 rounded-lg flex items-center gap-3 ${active===key?'bg-slate-900 text-white':'hover:bg-slate-50 text-slate-700'}`}>
            <Icon className="w-5 h-5"/><span className="font-medium">{label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-6 text-xs text-slate-500 border-t pt-4">
        <div className="font-semibold text-slate-700">AI‑Powered Tools</div>
        <div>Supercharge your sales process</div>
      </div>
    </aside>
  )
}
