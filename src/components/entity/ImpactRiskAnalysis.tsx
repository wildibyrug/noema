"use client"

import { motion } from 'framer-motion'
import { ShieldAlert, AlertTriangle, Zap, ArrowUpRight } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function ImpactRiskAnalysis() {
  const risks = [
    {
      label: "Market Impact Potential",
      level: "HIGH",
      statement: "Entity holds >12% of circulating liquidity in the SOL/USDC pool. Any rapid exit will cause a structural cascade (-15% slippage estimation).",
      color: "text-error"
    },
    {
      label: "Dump Amplification Risk",
      level: "MODERATE",
      statement: "High behavior correlation with 4 other large funds. If this entity leads, others typically follow within an 8-hour window.",
      color: "text-warning"
    }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <ShieldAlert className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Manipulation & Impact Risk</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {risks.map((risk, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-10 rounded-[3rem] border-l-2 border-l-error/30 bg-white/1 text-left relative group overflow-hidden"
          >
             <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">{risk.label}</span>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                  risk.level === 'HIGH' ? "bg-error/10 border-error/20 text-error" : "bg-warning/10 border-warning/20 text-warning"
                )}>
                   Level: {risk.level}
                </span>
             </div>
             
             <p className="text-base text-text-secondary leading-relaxed mb-8 italic">
                "{risk.statement}"
             </p>

             <div className="flex items-center gap-2 text-[10px] font-bold text-text-tertiary uppercase tracking-widest mt-auto">
                Detailed Risk Breakdown <ArrowUpRight className="w-4 h-4" />
             </div>

             {/* Background Alert Icon */}
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <AlertTriangle className="w-24 h-24" />
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
