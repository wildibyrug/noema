import { ArrowRight, CheckCircle2, Split } from 'lucide-react'

export function CrossMarketSignals() {
  const signals = [
    {
      name: "Price Action",
      status: "DIVERGING",
      reasoning: "ETH/BTC ratio weakening despite SPX hitting all-time highs."
    },
    {
      name: "On-Chain Flow",
      status: "ALIGNING",
      reasoning: "Stablecoin inflows matching spot buying pressure on major CEXs."
    },
    {
      name: "Derivatives (Funding)",
      status: "DIVERGING",
      reasoning: "Open Interest rising while funding rates turn negative (bearish divergence)."
    },
    {
      name: "Macro Correlation",
      status: "ALIGNING",
      reasoning: "Crypto beta to Nasdaq-100 remains > 0.8, indicating tight coupling."
    }
  ]

  return (
    <section className="mb-8">
      <h3 className="text-sm font-mono text-text-secondary uppercase tracking-widest mb-4">Cross-Market Signals</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {signals.map((signal, i) => (
          <div key={i} className="glass-card p-4 rounded-lg border border-border/50 flex flex-col justify-between hover:border-border transition-colors group">
             <div className="flex items-center justify-between mb-2">
               <span className="font-medium text-text-primary">{signal.name}</span>
               <div className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded-sm ${
                 signal.status === 'ALIGNING' 
                   ? 'bg-emerald-500/10 text-emerald-400' 
                   : 'bg-orange-500/10 text-orange-400'
               }`}>
                 {signal.status === 'ALIGNING' ? <CheckCircle2 className="w-3 h-3" /> : <Split className="w-3 h-3" />}
                 {signal.status}
               </div>
             </div>
             <p className="text-sm text-text-secondary leading-snug group-hover:text-text-primary transition-colors">
               {signal.reasoning}
             </p>
          </div>
        ))}
      </div>
    </section>
  )
}
