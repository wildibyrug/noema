"use client"

import { motion } from 'framer-motion'
import { Target, TrendingUp, TrendingDown, HelpCircle, ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function ScenarioMapping() {
  const scenarios = [
    {
      title: "Bull Case (Structural Absorption)",
      prob: "25%",
      logic: "Institutional entities continue absorbing retail sell-side pressure. Momentum builds as floating supply reaches multi-year lows.",
      invalidator: "Any coordinated entity exit sequence > $100M.",
      color: "text-emerald-400",
      bg: "bg-emerald-500/5",
      border: "border-emerald-500/20"
    },
    {
      title: "Neutral Case (Consolidation Cycle)",
      prob: "60%",
      logic: "Rotation continues within current sector. Smart capital remains neutral while awaiting macro-intelligence confirmation.",
      invalidator: "Breakout or breakdown of the '0.85' correlation cluster with BTC.",
      color: "text-accent",
      bg: "bg-accent/5",
      border: "border-accent/20"
    },
    {
      title: "Risk Case (Liquidity Sweep)",
      prob: "15%",
      logic: "Thinning depth on DEX gateways leads to a 'flash sweep' of leveraged retail long positions to re-test primary liquidity zones.",
      invalidator: "Immediate capital injection from market-maker clusters.",
      color: "text-error",
      bg: "bg-error/5",
      border: "border-error/20"
    }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3">
            <Target className="w-5 h-5 text-text-tertiary" />
            <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Outcome Scenarios</h2>
         </div>
         <div className="flex items-center gap-2 group cursor-help">
            <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Model Confidence: 88%</span>
            <HelpCircle className="w-3.5 h-3.5 text-text-tertiary group-hover:text-white transition-colors" />
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scenarios.map((s, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "glass-card p-8 rounded-[2.5rem] border flex flex-col items-start text-left relative group",
              s.bg, s.border
            )}
          >
             <div className="flex items-center justify-between w-full mb-6">
                <span className={cn("text-[10px] font-bold uppercase tracking-widest", s.color)}>{s.prob} Probability</span>
                {i === 0 ? <TrendingUp className={cn("w-4 h-4", s.color)} /> : 
                 i === 2 ? <TrendingDown className={cn("w-4 h-4", s.color)} /> : 
                 <Target className={cn("w-4 h-4", s.color)} />}
             </div>

             <h4 className="text-base font-bold text-white mb-4">{s.title}</h4>
             <p className="text-sm text-text-secondary leading-relaxed mb-8 italic">
               "{s.logic}"
             </p>

             <div className="mt-auto w-full pt-6 border-t border-white/5">
                <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest block mb-2">Invalidation Trigger</span>
                <p className="text-[10px] text-text-secondary leading-snug font-medium">
                   {s.invalidator}
                </p>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
