"use client"

import { motion } from 'framer-motion'
import { Target, Zap, ShieldCheck, HelpCircle, Command } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

import { useEntityBehaviorDetection } from '@/hooks/useIntelligence'

interface StrategyInferenceProps {
  id: string;
}

export function StrategyInference({ id = "default" }: StrategyInferenceProps) {
  const { data: behavior } = useEntityBehaviorDetection(id);

  const options = [
    { 
      label: 'Long-term Accumulation', 
      prob: behavior?.type === 'ACCUMULATION' ? Math.round(behavior.confidence * 100) : 15, 
      active: behavior?.type === 'ACCUMULATION', 
      intent: 'STABLE_HOLD' 
    },
    { 
      label: 'Short-term Rotation', 
      prob: behavior?.type === 'ROTATION' ? Math.round(behavior.confidence * 100) : 65, 
      active: behavior?.type === 'ROTATION', 
      intent: 'VELOCITY_FLIP' 
    },
    { 
      label: 'Liquidity Extraction', 
      prob: behavior?.type === 'DISTRIBUTION' ? Math.round(behavior.confidence * 100) : 10, 
      active: behavior?.type === 'DISTRIBUTION', 
      intent: 'EXIT_VIBE' 
    }
  ]

  return (
    <section className="mb-24">
      <div className="flex items-center justify-between mb-10">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-text-tertiary">
               <Target className="w-5 h-5" />
            </div>
            <div className="text-left">
               <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.35em]">Strategy Inference</h2>
               <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-50">Probabilistic Behavior Modeling</p>
            </div>
         </div>
         <div className="flex items-center gap-3 group cursor-help bg-white/[0.02] px-4 py-2 rounded-xl border border-white/[0.05]">
            <span className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest italic opacity-50">Based on pattern velocity v2.1</span>
            <HelpCircle className="w-3.5 h-3.5 text-text-tertiary group-hover:text-white transition-colors" />
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {options.map((opt, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "glass-card p-10 rounded-[3.5rem] border flex flex-col items-start text-left relative group transition-all duration-700 shadow-xl",
              opt.active ? "bg-indigo-500/[0.03] border-indigo-500/20 shadow-indigo-500/5" : "bg-white/[0.01] border-white/5 opacity-60 hover:opacity-100"
            )}
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/[0.01] blur-3xl pointer-events-none" />
             
             <div className="flex items-center justify-between w-full mb-8">
                <div className="flex flex-col gap-1">
                   <span className="text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-widest opacity-40">{opt.intent}</span>
                   <span className={cn("text-xs font-bold uppercase tracking-widest", opt.active ? "text-indigo-400" : "text-text-tertiary")}>
                      {opt.prob}% Likelihood
                   </span>
                </div>
                {opt.active && (
                   <div className="p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                      <Zap className="w-4 h-4 text-indigo-400 animate-pulse" />
                   </div>
                )}
             </div>

             <h4 className={cn("text-xl font-display font-bold mb-6 tracking-tight", opt.active ? "text-white" : "text-text-secondary")}>
                {opt.label}
             </h4>
             
             <p className="text-xs font-medium text-text-secondary leading-relaxed mb-10 italic opacity-80 group-hover:opacity-100 transition-opacity">
                &ldquo;{opt.active 
                  ? "Activity matches a rapid capital relocation profile. Moving from 'Safe Haven' assets into 'High-Beta' sectors within 12h windows, typical of seasonal rotation." 
                  : "Activity does not match the historical behavioral fingerprint of this strategy category."}&rdquo;
             </p>

             <div className="mt-auto w-full pt-8 border-t border-white/[0.05]">
                <div className="h-2 w-full bg-white/[0.05] rounded-full overflow-hidden border border-white/[0.05]">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${opt.prob}%` }}
                     transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                     className={cn("h-full", opt.active ? "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "bg-white/10")} 
                   />
                </div>
             </div>

             {/* Functional Icon reveal */}
             <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-5 transition-opacity">
                <Command className="w-12 h-12" />
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
