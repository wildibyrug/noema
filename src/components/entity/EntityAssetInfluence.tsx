"use client"

import { motion } from 'framer-motion'
import { Activity, ShieldCheck, TrendingUp, ArrowRight } from 'lucide-react'

export function EntityAssetInfluence() {
  const assets = [
    { name: "Ethereum", symbol: "ETH", influence: "HIGH", correlation: 0.92, notes: "Entity's volume accounts for 14% of CEX → Cold storage movement." },
    { name: "Arbitrum", symbol: "ARB", influence: "CRITICAL", correlation: 0.88, notes: "Leading indicator for local liquidity exhaustion in ARB pools." }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <Activity className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Entity → Asset Influence</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {assets.map((asset, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 rounded-[3rem] border border-white/5 bg-white/1 text-left group"
          >
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-bold text-sm text-white">
                      {asset.symbol[0]}
                   </div>
                   <div>
                      <h4 className="text-lg font-bold text-white leading-none mb-1">{asset.name}</h4>
                      <span className="text-[10px] font-mono text-text-tertiary uppercase">{asset.symbol}</span>
                   </div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                  asset.influence === 'CRITICAL' ? "bg-error/10 border-error/20 text-error" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                )}>
                   {asset.influence} INFLUENCE
                </div>
             </div>

             <p className="text-sm text-text-secondary leading-relaxed mb-8 italic">
                "{asset.notes}"
             </p>

             <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex flex-col">
                   <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">Behavioral Correlation</span>
                   <span className="text-sm font-mono font-bold text-white">{asset.correlation}</span>
                </div>
                <button className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2 group-hover:text-white transition-colors">
                   View Full Proof <ArrowRight className="w-3.5 h-3.5" />
                </button>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
