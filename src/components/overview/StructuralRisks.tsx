import { AlertOctagon, Flame } from 'lucide-react'

export function StructuralRisks() {
  const risks = [
    {
      title: "Protocol Treasury Concentration",
      description: "Concentrated outflows from major DAO treasuries could increase short-term volatility if sustained.",
      trigger: "Sustained net selling > $50M/day from top 10 Treasuries.",
      impact: "High",
    },
    {
      title: "Leverage Overhang in Alts",
      description: "Open Interest in altcoin perps is at 3-month highs while spot volume lags.",
      trigger: "BTC drop > 5% initiates cascade liquidation.",
      impact: "Critical",
    }
  ]

  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-4 text-orange-400">
        <AlertOctagon className="w-4 h-4" />
        <h3 className="text-sm font-mono uppercase tracking-widest font-bold">Structural Risks & Watchpoints</h3>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {risks.map((risk, i) => (
          <div key={i} className="glass-card p-6 rounded-xl border border-red-900/30 bg-red-900/5 hover:bg-red-900/10 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <h4 className="text-lg font-medium text-text-primary">{risk.title}</h4>
              <div className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                Impact: {risk.impact}
              </div>
            </div>
            
            <p className="text-sm text-text-secondary leading-relaxed mb-6 border-l-2 border-red-500/30 pl-4 py-1">
              &ldquo;{risk.description}&rdquo;
            </p>
            
            <div className="flex items-center gap-2 text-xs text-text-secondary/80 bg-surface/50 p-2 rounded">
               <Flame className="w-3.5 h-3.5 text-orange-500" />
               <span className="font-mono text-orange-400">TRIGGER:</span>
               <span>{risk.trigger}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
