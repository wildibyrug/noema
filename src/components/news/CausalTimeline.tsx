"use client"

import { motion } from 'framer-motion'
import { Zap, Activity, Waves, Radar, ArrowRight, Circle } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function CausalTimeline() {
  const steps = [
    {
      time: "10:00 AM",
      event: "Policy Speech (Liquidity Dial Change)",
      reaction: "Market Volatility Spike (+3.2%)",
      behavior: "Cluster #89 (Jump) leads rotation into L1s",
      signal: "Structure Shift: Defensive Inflow Triggered",
      type: "MACRO"
    },
    {
      time: "12:15 PM",
      event: "Regulatory Draft Release (Self-Custody)",
      reaction: "DEX Native Token Premium Growth",
      behavior: "Massive CEX → Cold-Storage Relay Sync",
      signal: "Coordination: Systemic Self-Custody Migration",
      type: "REGULATORY"
    }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-10">
         <Activity className="w-5 h-5 text-accent" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Causal Chain Timeline</h2>
      </div>

      <div className="relative">
         {/* Vertical Path */}
         <div className="absolute left-[20px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent via-white/10 to-transparent" />

         <div className="space-y-16">
            {steps.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-8 relative"
              >
                 {/* Connection Dot */}
                 <div className="absolute left-[16px] top-2 z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
                 </div>
                 
                 <div className="pl-12 flex-1">
                    <div className="flex items-center gap-3 mb-6">
                       <span className="text-[10px] font-mono text-text-tertiary">{s.time}</span>
                       <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[8px] font-bold text-text-tertiary uppercase tracking-widest">{s.type}</span>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                       {/* 1. The Event */}
                       <div className="glass-card p-6 rounded-2xl border border-white/5 bg-white/1 text-left group">
                          <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest mb-2 block">01. Event (Causal)</span>
                          <h4 className="text-sm font-bold text-white group-hover:text-accent transition-colors">{s.event}</h4>
                       </div>

                       {/* 2. Reaction */}
                       <div className="glass-card p-6 rounded-2xl border border-white/5 bg-white/1 text-left group">
                          <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest mb-2 block">02. Market Reaction</span>
                          <h4 className="text-sm font-bold text-white">{s.reaction}</h4>
                       </div>

                       {/* 3. Behavior */}
                       <div className="glass-card p-6 rounded-2xl border border-accent/10 bg-accent/5 text-left group">
                          <span className="text-[8px] font-bold text-accent uppercase tracking-widest mb-2 block flex items-center gap-1">
                             <Waves className="w-3 h-3" /> 03. On-Chain Behavior
                          </span>
                          <h4 className="text-sm font-bold text-white">{s.behavior}</h4>
                       </div>

                       {/* 4. Signal */}
                       <div className="glass-card p-6 rounded-2xl border border-white/5 bg-white/1 text-left group">
                          <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest mb-2 block flex items-center gap-1">
                             <Radar className="w-3 h-3 text-orange-400" /> 04. NOEMA Signal
                          </span>
                          <h4 className="text-sm font-bold text-orange-400">{s.signal}</h4>
                       </div>
                    </div>
                 </div>
              </motion.div>
            ))}
         </div>
      </div>
    </section>
  )
}
