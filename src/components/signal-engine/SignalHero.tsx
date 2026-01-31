"use client"

import { motion } from 'framer-motion'
import { Clock, Radar, CheckCircle2, ShieldAlert } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface SignalHeroProps {
  type: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  title: string
  summary: string
  confidence: number
  timestamp: string
}

export function SignalHero({ 
  type = "Behavior Shift",
  severity = "HIGH",
  title = "Coordinated Entity Rotation Detected",
  summary = "Three coordinated entities reduced exposure within a 12h window. Historical pattern suggests short-term downside risk.",
  confidence = 94,
  timestamp = "24m ago"
}: Partial<SignalHeroProps>) {
  return (
    <div className="mb-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-12">
        <div className="text-left flex-1 min-w-0">
          <div className="flex items-center gap-4 mb-6">
             <div className={cn(
               "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border shadow-sm",
               severity === 'CRITICAL' ? "bg-error/10 border-error/20 text-error" :
               severity === 'HIGH' ? "bg-orange-500/10 border-orange-500/20 text-orange-400" :
               "bg-accent/10 border-accent/20 text-accent"
             )}>
                {type} // {severity} SEVERITY
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.03] border border-white/[0.05] rounded-full">
                <Clock className="w-3.5 h-3.5 text-text-tertiary" />
                <span className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-widest">{timestamp}</span>
             </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tighter leading-[1.1] max-w-5xl mb-6">
            {title}
          </h1>
          <div className="flex items-center gap-3">
             <div className="w-8 h-[1px] bg-accent" />
             <p className="text-[10px] text-accent font-bold uppercase tracking-[0.4em] opacity-80">
               EXPLAINABLE SIGNAL DOSSIER #402
             </p>
          </div>
        </div>

        <div className="flex items-center gap-10 bg-white/[0.01] border border-white/[0.05] p-8 rounded-[2.5rem] lg:min-w-[320px]">
           <div className="flex-1">
              <span className="label-sm block mb-2 opacity-50">Signal Confidence</span>
              <div className="flex items-center gap-4">
                 <span className="text-4xl font-display font-bold text-white tabular-nums">{confidence}%</span>
                 <div className="flex-1 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${confidence}%` }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className="h-full bg-accent shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                    />
                 </div>
              </div>
           </div>
           
           <div className="p-4 bg-accent/5 rounded-2xl border border-accent/20 text-accent relative">
              <Radar className="w-8 h-8 animate-pulse" />
              <div className="absolute inset-0 bg-accent/10 blur-xl rounded-full opacity-50" />
           </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-10 lg:p-14 rounded-[3.5rem] border border-white/[0.05] bg-gradient-to-br from-white/[0.02] to-transparent relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] -z-10" />
        
        <div className="text-left relative z-10">
           <div className="flex items-center gap-3 mb-10">
              <div className="p-1 px-4 bg-white/[0.03] border border-white/[0.1] rounded-full text-[9px] font-bold text-text-tertiary uppercase tracking-[0.3em]">
                 Synthesis Branch
              </div>
           </div>
           
           <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-medium text-white mb-12 tracking-tight leading-[1.3] max-w-5xl">
            &ldquo;{summary}&rdquo;
           </h2>

           <div className="flex flex-wrap items-center gap-10 pt-10 border-t border-white/[0.05]">
              <div className="flex items-center gap-3">
                 <CheckCircle2 className="w-4.5 h-4.5 text-accent" />
                 <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.2em]">Model Agreement: <span className="text-white">High (0.94)</span></span>
              </div>
              <div className="flex items-center gap-3">
                 <ShieldAlert className="w-4.5 h-4.5 text-text-tertiary opacity-40" />
                 <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.2em]">Provenance: <span className="text-white">Verified Telemetry</span></span>
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  )
}
