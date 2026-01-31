"use client"

import { motion } from 'framer-motion'
import { ShieldCheck, XCircle, HelpCircle } from 'lucide-react'

export function SignalRiskInterpretation() {
  const points = [
    { 
      type: 'DOES', 
      label: "What this signal DOES mean", 
      desc: "It confirms a systematic change in institutional stance. High-velocity actors are exiting local positions to lock in unrealized returns.",
      icon: ShieldCheck, 
      color: 'text-accent',
      bg: 'bg-accent/5',
      border: 'border-accent/20'
    },
    { 
      type: 'DOES_NOT', 
      label: "What this signal DOES NOT mean", 
      desc: "It is not a signal of systemic insolvency or long-term structural failure. The macro-narrative for these assets remains intact.",
      icon: XCircle, 
      color: 'text-error',
      bg: 'bg-error/5',
      border: 'border-error/20'
    }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3">
            <HelpCircle className="w-5 h-5 text-text-tertiary" />
            <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Risk Interpretation</h2>
         </div>
         <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest italic opacity-60">Objective Calibration Layer</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {points.map((p, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-10 rounded-[3rem] border ${p.border} ${p.bg} text-left relative group overflow-hidden`}
          >
             <div className="flex items-center gap-4 mb-8">
                <div className={`p-3 bg-white/5 rounded-2xl ${p.color}`}>
                   <p.icon className="w-6 h-6" />
                </div>
                <h4 className={`text-lg font-bold ${p.color}`}>{p.label}</h4>
             </div>
             
             <p className="text-base text-text-secondary leading-relaxed italic">
                "{p.desc}"
             </p>

             {/* Background Decoration */}
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <p.icon className="w-16 h-16" />
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
