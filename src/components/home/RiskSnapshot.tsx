"use client"

import { motion } from 'framer-motion'
import { AlertCircle, ChevronRight, ShieldAlert } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useIntelligenceStore } from '@/store/useIntelligenceStore'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function RiskSnapshot() {
  const { signals } = useIntelligenceStore()
  
  // Filter high severity signals for the snapshot
  const risks = signals
    .filter(s => s.severity === 'HIGH' || s.severity === 'CRITICAL')
    .slice(0, 2)
    .map(s => ({
      title: s.title,
      description: s.summary,
      severity: s.severity === 'CRITICAL' ? "ATTENTION" : "OBSERVE",
      type: s.type.toUpperCase()
    }))

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <ShieldAlert className="w-4 h-4 text-text-tertiary" />
         <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.25em] text-left">Defensive Awareness Layer</h2>
         <div className="flex-1 h-[1px] bg-white/[0.05]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {risks.map((risk, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-error/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem] blur-2xl" />
            <div className="glass-card p-8 rounded-[2rem] border border-white/[0.05] bg-white/[0.01] flex items-start gap-6 relative z-10 hover:border-error/20 transition-all">
               <div className={cn(
                 "p-3 rounded-2xl border shrink-0 transition-colors",
                 risk.severity === 'ATTENTION' ? "bg-error/5 border-error/20 text-error" : "bg-warning/5 border-warning/20 text-warning"
               )}>
                  <AlertCircle className="w-5 h-5" />
               </div>
               <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-3">
                     <span className="mono-xs opacity-50">{risk.type}</span>
                     <span className={cn(
                       "text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border",
                       risk.severity === 'ATTENTION' ? "border-error/20 text-error" : "border-warning/20 text-warning"
                     )}>{risk.severity}</span>
                  </div>
                  <h4 className="text-lg font-display font-bold text-white mb-2 leading-tight group-hover:text-error/80 transition-colors">{risk.title}</h4>
                  <p className="text-sm text-text-secondary leading-relaxed font-medium opacity-70 group-hover:opacity-100 transition-opacity">
                     {risk.description}
                  </p>
               </div>
               <div className="pt-1">
                 <ChevronRight className="w-4 h-4 text-text-tertiary group-hover:text-white group-hover:translate-x-1 transition-all" />
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
