export default function Widgets(){
  const cards = [
    {title:'Recent Clients', value:'—'},
    {title:'Meetings Analyzed', value:'—'},
    {title:'Proposals Generated', value:'—'},
    {title:'Emails Sent', value:'—'},
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((c, i)=>(
        <div key={i} className="bg-white p-5 rounded-2xl border">
          <div className="text-sm text-slate-500">{c.title}</div>
          <div className="mt-2 text-2xl font-bold">{c.value}</div>
        </div>
      ))}
    </div>
  )
}