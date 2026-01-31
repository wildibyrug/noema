import { ArrowUpRight, ArrowDownRight, Minus, Activity } from 'lucide-react'

import Link from 'next/link'

export function SectorBreakdown() {
  const sectors = [
    {
      name: "L1 / L2 Infrastructure",
      flow: "Inflow",
      activity: "High",
      narrative: "Institutions front-running Dencun upgrade on Ethereum mainnet.",
      trend: "up"
    },
    {
      name: "DeFi",
      flow: "Neutral",
      activity: "Moderate",
      narrative: "Yield compression leading to rotation out of lending protocols.",
      trend: "flat"
    },
    {
      name: "NFTs",
      flow: "Outflow",
      activity: "Low",
      narrative: "Liquidity draining to meme tokens; floor prices softening.",
      trend: "down"
    },
    {
      name: "SocialFi",
      flow: "Spike",
      activity: "Very High",
      narrative: "Farcaster frames driving speculative user acquisition.",
      trend: "spike"
    },
    {
      name: "GameFi",
      flow: "Neutral",
      activity: "Low",
      narrative: "Awaiting major releases; governance tokens dormant.",
      trend: "flat"
    }
  ]

  return (
    <section className="mb-8">
      <h3 className="text-sm font-mono text-text-secondary uppercase tracking-widest mb-4">Sector Breakdown</h3>
      <div className="space-y-3">
        {sectors.map((sector, i) => (
          <Link href="/news" key={i} className="glass-card interactive-item p-4 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-border/30 hover:bg-surface-highlight/30 hover:border-accent/40 transition-all">
            
            {/* Sector Info */}
            <div className="min-w-[150px]">
              <h4 className="text-base font-medium text-text-primary">{sector.name}</h4>
              <div className="flex items-center gap-2 mt-1">
                 <span className={`text-xs font-bold px-1.5 py-0.5 rounded-sm ${
                   sector.trend === 'up' || sector.trend === 'spike' ? 'bg-emerald-500/10 text-emerald-400' :
                   sector.trend === 'down' ? 'bg-red-500/10 text-red-400' :
                   'bg-white/5 text-text-secondary'
                 }`}>
                   {sector.flow}
                 </span>
                 <span className="text-xs text-text-secondary flex items-center gap-1">
                   <Activity className="w-3 h-3" /> {sector.activity} Activity
                 </span>
              </div>
            </div>

            {/* Narrative */}
            <div className="flex-1 md:pl-8 md:border-l border-border/30">
               <p className="text-sm text-text-secondary leading-snug">
                 {sector.narrative}
               </p>
            </div>

            {/* Trend Icon */}
            <div className="hidden md:flex items-center justify-end w-12 text-text-secondary/50">
               {sector.trend === 'up' && <ArrowUpRight className="w-5 h-5 text-emerald-400" />}
               {sector.trend === 'spike' && <ArrowUpRight className="w-5 h-5 text-emerald-400 stroke-[3px]" />}
               {sector.trend === 'down' && <ArrowDownRight className="w-5 h-5 text-red-400" />}
               {sector.trend === 'flat' && <Minus className="w-5 h-5" />}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
