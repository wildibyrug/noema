"use client"

import { motion } from 'framer-motion'
import { Zap, TrendingUp, TrendingDown, Layers, ArrowRight, Gauge } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function NarrativeDynamics() {
  const narratives = [
    { 
      name: "Institutional Private Yield", 
      strength: 92, 
      shift: "+12%", 
      status: "DOMINANT", 
      catalyst: "Integration of RWA frameworks in top-5 CEXs",
      onChainEvidence: "Multi-billion outflow from retail pools to whitelisted vaults."
    },
    { 
      name: "Decentralized Compute (DePIN)", 
      strength: 65, 
      shift: "+4%", 
      status: "SHIFTING", 
      catalyst: "Major L1 partnership for AI compute distribution",
      onChainEvidence: "60% increase in validator node acquisition from smart clusters."
    },
    { 
      name: "L2 Revenue Scaling", 
      strength: 42, 
      shift: "-8%", 
      status: "FATIGUED", 
      catalyst: "Sequencer fee compression discourse",
      onChainEvidence: "Reduction in LP depth on secondary DEX gateways."
    }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-text-tertiary" />
            <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Narrative Pulse Dynamics</h2>
         </div>
         <div className="flex items-center gap-2 group cursor-help">
            <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Aggregate Narrative Strength: 74%</span>
            <Gauge className="w-4 h-4 text-text-tertiary group-hover:text-white transition-colors" />
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {narratives.map((nar, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-10 rounded-[3rem] border border-white/5 bg-white/1 text-left relative overflow-hidden group hover:bg-white/2 transition-all duration-500"
          >
             <div className="flex items-center justify-between mb-8">
                <div className={cn(
                  "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                  nar.status === 'DOMINANT' ? "bg-accent/10 border-accent/20 text-accent" :
                  nar.status === 'SHIFTING' ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" :
                  "bg-white/5 border-white/10 text-text-tertiary"
                )}>
                   {nar.status}
                </div>
                <div className="flex items-center gap-2">
                   {nar.shift.startsWith('+') ? <TrendingUp className="w-4 h-4 text-emerald-400" /> : <TrendingDown className="w-4 h-4 text-error" />}
                   <span className={cn("text-[10px] font-bold uppercase", nar.shift.startsWith('+') ? "text-emerald-400" : "text-error")}>
                      {nar.shift}
                   </span>
                </div>
             </div>

             <h3 className="text-xl font-bold text-white mb-6 leading-tight group-hover:text-accent transition-colors">
                {nar.name}
             </h3>

             <div className="space-y-6">
                <div>
                   <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest block mb-2">Narrative Catalyst</span>
                   <p className="text-xs text-text-secondary leading-relaxed border-l border-white/10 pl-4">{nar.catalyst}</p>
                </div>
                <div>
                   <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest block mb-2">On-Chain Evidence</span>
                   <p className="text-xs text-text-secondary leading-relaxed border-l border-accent/20 pl-4 italic">"{nar.onChainEvidence}"</p>
                </div>
             </div>

             <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex-1 h-1.5 bg-white/5 rounded-full mr-4 overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${nar.strength}%` }}
                     className={cn("h-full", nar.status === 'DOMINANT' ? "bg-accent" : "bg-white/20")} 
                   />
                </div>
                <span className="text-[10px] font-mono text-text-tertiary">{nar.strength}%</span>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
