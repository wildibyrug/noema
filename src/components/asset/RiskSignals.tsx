"use client"

import { motion } from 'framer-motion'
import { ShieldAlert, AlertTriangle, Fingerprint, Zap, Activity } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useAssetSignals } from '@/hooks/useIntelligence'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface RiskSignalsProps {
  symbol: string;
}

export function RiskSignals({ symbol }: RiskSignalsProps) {
  const { data: signals, isLoading } = useAssetSignals(symbol);

  if (isLoading) {
    return (
      <div className="w-full h-32 glass-card rounded-[3rem] border border-white/10 flex items-center justify-center mb-16 opacity-30">
        <Activity className="w-6 h-6 animate-pulse" />
      </div>
    )
  }

  const risks = signals?.slice(0, 3).map(s => ({
    label: s.title,
    status: s.severity,
    statement: s.summary,
    color: s.severity === 'CRITICAL' ? 'text-red-500' : 'text-warning'
  })) || []

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <ShieldAlert className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Defensive Awareness</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {risks.map((risk, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 text-left relative group overflow-hidden"
          >
             <div className="flex items-center justify-between mb-6">
                <div className={cn(
                  "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                  risk.status === 'LOW' ? "bg-accent/10 border-accent/20 text-accent" : 
                  "bg-orange-500/10 border-orange-500/20 text-orange-400"
                )}>
                   Risk State: {risk.status}
                </div>
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  risk.status === 'LOW' ? "bg-accent" : "bg-orange-500 animate-pulse"
                )} />
             </div>

             <h4 className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-2">{risk.label}</h4>
             <p className="text-sm text-text-secondary leading-relaxed italic">
               "{risk.statement}"
             </p>
             
             {/* Subtle Visual Alert */}
             {risk.status !== 'LOW' && (
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <AlertTriangle className="w-12 h-12 text-orange-500" />
               </div>
             )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
