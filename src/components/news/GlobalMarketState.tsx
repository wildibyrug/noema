"use client"

import { motion } from 'framer-motion'
import { Globe, Wind, ShieldAlert, Activity, TrendingDown, Layers } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

import { useMarketPulse } from '@/hooks/useIntelligence'

export function GlobalMarketState() {
  const { data: pulse, isLoading } = useMarketPulse();

  const forces = [
    { label: "Rates", status: "Neutral" },
    { label: "Liquidity", status: pulse?.regime === 'Extreme Stress' ? "Tightening" : "Stable" },
    { label: "Regulation", status: "Uncertain" },
    { label: "Narrative", status: "Structural Rotation" }
  ]

  if (isLoading || !pulse) return <div className="h-16 mb-12 animate-pulse bg-white/5 rounded-full" />;

  return (
    <section className="mb-12">
      <div className="glass-card p-2 rounded-full border border-white/5 bg-white/2 backdrop-blur-3xl overflow-hidden relative">
        <div className="flex flex-col md:flex-row items-center gap-6 px-8 py-2">
           {/* Regime Badge */}
           <div className="flex items-center gap-3 pr-8 border-r border-white/10 shrink-0">
             <div className={cn(
               "w-2 h-2 rounded-full animate-pulse",
               pulse.regime === 'Extreme Stress' ? "bg-red-500" : "bg-accent"
             )} />
             <span className="text-[10px] font-bold text-white uppercase tracking-widest">Macro Regime: {pulse.regime}</span>
           </div>

           {/* Dominant Forces */}
           <div className="flex-1 flex items-center justify-around gap-8 py-2">
              {forces.map((force, i) => (
                <div key={i} className="flex items-center gap-3">
                   <span className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest">{force.label}</span>
                   <span className={cn(
                     "text-[9px] font-bold uppercase",
                     force.status === 'Tightening' ? "text-red-500" : 
                     force.status === 'Uncertain' ? "text-orange-400" :
                     "text-white"
                   )}>{force.status}</span>
                </div>
              ))}
           </div>

           {/* Summary Text */}
           <div className="hidden lg:flex items-center gap-3 pl-8 border-l border-white/10 shrink-0">
             <span className="text-[10px] text-text-secondary italic max-w-xs truncate">
               "{pulse.summary}"
             </span>
           </div>
        </div>
      </div>
    </section>
  )
}
