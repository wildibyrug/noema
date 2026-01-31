"use client"

import { motion } from 'framer-motion'
import { ShieldAlert, ArrowUpRight, Target } from 'lucide-react'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { intelligenceService } from '@/lib/intelligence/service'
import { useRiskExposure } from '@/hooks/useIntelligence'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function RiskExposure() {
  const { data: riskData, isLoading } = useRiskExposure();
  const [risks, setRisks] = useState<{ label: string, level: 'HIGH' | 'MODERATE' | 'CALM', statement: string }[]>([])

  useEffect(() => {
    if (riskData) {
      setRisks(riskData)
    }
  }, [riskData])

  if (isLoading && risks.length === 0) {
    return (
      <div className="w-full h-64 flex flex-col items-center justify-center opacity-20 border border-white/[0.05] rounded-[3rem] mb-32">
         <ShieldAlert className="w-6 h-6 animate-pulse mb-4 text-accent" />
         <span className="mono-xs">Calculating Recursive Risk...</span>
      </div>
    )
  }

  return (
    <section className="mb-32">
      <div className="flex items-center gap-4 mb-16">
         <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-text-tertiary">
            <ShieldAlert className="w-5 h-5" />
         </div>
         <div className="text-left">
            <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Defensive Awareness</h2>
            <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-60">Systemic Exposure Calibration</p>
         </div>
         <div className="flex-1 h-[px] bg-white/[0.05] ml-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {risks.map((risk, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group relative"
          >
            <div className={cn(
              "absolute inset-0 opacity-0 group-hover:opacity-100 transition-all rounded-[3rem] blur-3xl -z-10",
              risk.level === 'HIGH' ? "bg-red-500/10" : risk.level === 'MODERATE' ? "bg-orange-500/5" : "bg-accent/5"
            )} />
            <div className="glass-card interactive-item p-10 lg:p-12 rounded-[3.5rem] border border-white/[0.05] bg-white/[0.01] flex flex-col items-start text-left relative z-10 hover:border-white/[0.12] transition-all duration-700 shadow-2xl shadow-black/40">
               <div className="flex items-center justify-between w-full mb-10">
                  <div className="flex items-center gap-3">
                     <Target className="w-4 h-4 text-text-tertiary opacity-30" />
                     <span className="label-sm opacity-50">{risk.label}</span>
                  </div>
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] border shadow-lg",
                    risk.level === 'HIGH' ? "bg-red-500/10 border-red-500/20 text-red-400" : 
                    risk.level === 'MODERATE' ? "bg-orange-500/10 border-orange-500/20 text-orange-400" :
                    "bg-accent/10 border-accent/20 text-accent"
                  )}>
                     Level: {risk.level}
                  </div>
               </div>
               
               <p className="text-base font-medium text-text-secondary leading-relaxed mb-12 italic opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                 &ldquo;{risk.statement}&rdquo;
               </p>

               <div className="mt-auto w-full pt-8 border-t border-white/[0.05] flex items-center justify-between group/mitigation cursor-pointer">
                  <span className="text-[10px] font-bold text-text-tertiary group-hover/mitigation:text-white transition-colors uppercase tracking-[0.3em]">
                     Mitigation Blueprint
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.05] flex items-center justify-center group-hover/mitigation:bg-accent group-hover/mitigation:border-accent transition-all duration-500">
                     <ArrowUpRight className="w-4 h-4 text-text-tertiary group-hover/mitigation:text-white transition-all" />
                  </div>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
