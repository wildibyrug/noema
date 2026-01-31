"use client"

import { motion } from 'framer-motion'
import { Target, TrendingUp, TrendingDown, Layers, Globe } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function ComparativePositioning() {
  const comparisons = [
    { label: "Relative Strength vs BTC", value: "-4.2%", trend: 'DOWN' },
    { label: "Relative Strength vs Sector", value: "+1.8%", trend: 'UP' },
    { label: "Trust Score Index", value: "92/100", trend: 'NEUTRAL' }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <Globe className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Sector Positioning</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Narrative Context */}
        <div className="lg:col-span-12 glass-card p-10 rounded-[3rem] border border-white/5 bg-gradient-to-br from-surface to-background text-left relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[100px] -z-10" />
           
           <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                 <div className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] font-bold text-accent uppercase tracking-widest w-fit mb-6">
                    Narrative context
                 </div>
                 <h3 className="text-2xl font-bold text-white mb-6 leading-tight">
                    Positioned as the core settlement layer for <br className="hidden md:block" />
                    the expanding 'Institutional Private Yield' narrative.
                 </h3>
                 <p className="text-sm text-text-secondary leading-relaxed max-w-2xl mb-8">
                    The asset is currently benefiting from a sector-wide migration towards compliant yield primitives. While social sentiment is noise-heavy, the on-chain settlement volume for this specific asset has grown 4x vs the L1 average.
                 </p>
                 <div className="flex flex-wrap items-center gap-8">
                    {comparisons.map((c, i) => (
                      <div key={i} className="flex flex-col border-r border-white/10 pr-8 last:border-0 hover:scale-105 transition-transform duration-300 origin-left cursor-default">
                         <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-1">{c.label}</span>
                         <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-white">{c.value}</span>
                            {c.trend === 'UP' && <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />}
                            {c.trend === 'DOWN' && <TrendingDown className="w-3.5 h-3.5 text-error" />}
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="hidden lg:flex w-64 h-64 items-center justify-center relative">
                 {/* Visual Sector Graph / Rings */}
                 <div className="absolute inset-0 border border-white/5 rounded-full" />
                 <div className="absolute inset-8 border border-white/10 rounded-full" />
                 <div className="absolute inset-16 border border-white/20 rounded-full" />
                 <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-0"
                 >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full shadow-[0_0_12px_rgba(58,111,247,0.8)]" />
                 </motion.div>
                 <Layers className="w-12 h-12 text-white/20" />
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}
