"use client"

import { motion } from 'framer-motion'
import { Activity, Wind, Zap } from 'lucide-react'

export function MarketContextStrip() {
  const contexts = [
    { label: "Capital Flow", status: "Neutral", value: "-$42M Net", icon: Activity },
    { label: "Narrative Shift", status: "Active", value: "+14% AI Sector", icon: Zap },
    { label: "Macro Pulse", status: "Risk-Off", value: "Yields Rising", icon: Wind }
  ]

  return (
    <div className="flex flex-wrap gap-6 mb-24">
      {contexts.map((ctx, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 min-w-[220px] glass-card p-6 rounded-[1.5rem] border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-4">
             <div className="p-2.5 bg-white/[0.03] rounded-xl border border-white/[0.05] group-hover:border-accent/40 group-hover:bg-accent/5 transition-all">
                <ctx.icon className="w-4 h-4 text-text-tertiary group-hover:text-accent transition-colors" />
             </div>
             <div className="text-left">
                <span className="label-sm block mb-1 opacity-60">{ctx.label}</span>
                <div className="flex items-baseline gap-3">
                   <h5 className="text-base font-display font-bold text-white tracking-tight">{ctx.value}</h5>
                   <span className="text-[9px] font-mono text-text-tertiary uppercase font-bold tracking-widest">{ctx.status}</span>
                </div>
             </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
