import { Info } from 'lucide-react'

export function CapitalAllocation() {
  // Mock data for distribution
  const allocation = [
    { label: "Smart Money", pct: 45, color: "bg-emerald-500", desc: "Accumulating heavily in L2 infra" },
    { label: "Protocol Treasuries", pct: 30, color: "bg-blue-500", desc: "Reducing stablecoin exposure" },
    { label: "Retail", pct: 25, color: "bg-purple-500", desc: "Chasing meme rotation (high risk)" },
  ]

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-mono text-text-secondary uppercase tracking-widest">Capital Allocation Map</h3>
        <div className="flex items-center gap-1 text-xs text-text-secondary">
          <Info className="w-3 h-3" />
          <span>Based on 24h net flow volume</span>
        </div>
      </div>

      <div className="glass-card p-6 rounded-xl border border-border/50">
        
        {/* Visual Bar Map */}
        <div className="flex h-16 w-full rounded-md overflow-hidden mb-6">
          {allocation.map((item, i) => (
            <div 
              key={i} 
              style={{ width: `${item.pct}%` }} 
              className={`${item.color} relative group cursor-help transition-all hover:brightness-110`}
            >
               {/* Tooltip */}
               <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-48 p-2 bg-surface-highlight border border-border rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none text-center">
                 <div className="text-xs font-bold text-text-primary mb-1">{item.label}: {item.pct}%</div>
                 <div className="text-[10px] text-text-secondary">{item.desc}</div>
               </div>
            </div>
          ))}
        </div>

        {/* Legend / Details */}
        <div className="grid grid-cols-3 gap-4">
           {allocation.map((item, i) => (
             <div key={i} className="text-center">
               <div className="flex items-center justify-center gap-2 mb-1">
                 <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                 <span className="text-sm font-medium text-text-primary">{item.label}</span>
               </div>
               <div className="text-2xl font-light text-text-primary mb-1">{item.pct}%</div>
               <p className="text-xs text-text-secondary leading-tight max-w-[120px] mx-auto opacity-70">
                 {item.desc}
               </p>
             </div>
           ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-border/30 text-center">
           <p className="text-sm text-text-secondary italic">
             &ldquo;Capital concentration increased in <span className="text-text-primary font-medium">Smart Money</span> segments over the past 48 hours.&rdquo;
           </p>
        </div>

      </div>
    </section>
  )
}
