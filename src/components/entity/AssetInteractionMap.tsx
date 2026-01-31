"use client"

import { motion } from 'framer-motion'
import { Target, Zap, Layers, Globe, Command, Network } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function AssetInteractionMap() {
  const sectors = [
    { name: 'AI Compute', share: 45, items: ['TAO', 'RNDR'], status: 'Primary Intent' },
    { name: 'DeFi (L2)', share: 30, items: ['ARB', 'OP'], status: 'Secondary' },
    { name: 'Infrastructure', share: 25, items: ['ETH', 'LINK'], status: 'Neutral' }
  ]

  return (
    <section className="mb-24">
      <div className="flex items-center gap-4 mb-10">
         <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-text-tertiary">
            <Network className="w-5 h-5" />
         </div>
         <div className="text-left">
            <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.35em]">Asset Interaction Map</h2>
            <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-50">Cross-chain structural topology</p>
         </div>
         <div className="flex-1 h-[1px] bg-white/[0.05] ml-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {sectors.map((sector, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card p-10 rounded-[3rem] border border-white/[0.08] bg-white/[0.01] hover:bg-white/[0.03] text-left relative group overflow-hidden shadow-2xl transition-all duration-700"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/[0.02] blur-3xl rounded-full translate-x-10 -translate-y-10 group-hover:bg-indigo-500/[0.05] transition-all" />
             
             <div className="flex items-start justify-between mb-10">
                <div className="flex flex-col gap-1">
                   <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.2em] opacity-40 font-mono">{sector.status}</span>
                   <div className="text-sm font-bold text-white uppercase tracking-widest">{sector.name}</div>
                </div>
                <div className="text-3xl font-display font-bold text-white tracking-tighter tabular-nums group-hover:text-indigo-400 transition-colors">{sector.share}%</div>
             </div>

             <div className="flex flex-wrap gap-2.5 mb-12">
                {sector.items.map(item => (
                  <div key={item} className="px-4 py-2 bg-white/[0.02] border border-white/[0.08] rounded-xl text-[10px] font-bold text-white group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 group-hover:text-indigo-200 transition-all shadow-lg">
                     {item}
                  </div>
                ))}
             </div>

             <div className="mt-auto pt-8 border-t border-white/[0.05] flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                   <span className="text-[9px] font-bold text-text-tertiary uppercase tracking-[0.2em]">Frequency</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest bg-emerald-500/5 px-2.5 py-1 rounded-lg border border-emerald-500/10">High Correlation</span>
             </div>

             {/* Functional Stamp Icon */}
             <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none">
                <Command className="w-12 h-12 text-white" />
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
