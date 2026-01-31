"use client"

import { motion } from 'framer-motion'
import { History, CheckCircle2, XCircle, RefreshCw, Command, Terminal } from 'lucide-react'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useInsightHistory } from '@/hooks/useIntelligence'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function InsightHistory() {
  const { data: history, isLoading } = useInsightHistory();

  if (isLoading || !history) {
    return (
      <div className="w-full h-48 flex items-center justify-center opacity-20 glass-card rounded-[3rem] border border-white/[0.05] mb-20">
         <History className="w-6 h-6 animate-pulse" />
      </div>
    )
  }

  return (
    <section className="mb-40">
      <div className="flex items-center gap-4 mb-12">
         <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-text-tertiary">
            <History className="w-5 h-5" />
         </div>
         <div className="text-left">
            <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Awareness Registry</h2>
            <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-60">Session Correlation Audit</p>
         </div>
         <div className="flex-1 h-[px] bg-white/[0.05] ml-6" />
      </div>

      <div className="glass-card p-10 lg:p-14 rounded-[3.5rem] border border-white/[0.05] bg-white/[0.01] shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 left-0 w-64 h-64 bg-accent/[0.02] blur-[100px] -z-10" />
         
         <div className="space-y-12">
            {history.map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-10 justify-between group p-6 -mx-6 rounded-2xl hover:bg-white/[0.02] border border-transparent hover:border-white/[0.05] transition-all duration-300 cursor-default"
              >
                 <div className="flex items-center gap-8 text-left flex-1">
                    <div className={cn(
                      "p-4 bg-white/[0.03] rounded-2xl border border-white/[0.06] transition-all duration-500 group-hover:border-accent/40 shadow-xl",
                      item.status === 'POSITIVE' ? "text-accent" : 
                      item.status === 'WARNING' ? "text-orange-400" : "text-text-tertiary"
                    )}>
                       {item.status === 'POSITIVE' ? <CheckCircle2 className="w-4 h-4" /> : 
                        item.status === 'WARNING' ? <RefreshCw className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    </div>
                    <div>
                       <span className="label-sm block mb-2 opacity-50 tracking-[0.2em]">{item.type}</span>
                       <p className="text-lg font-display font-bold text-white group-hover:text-accent transition-colors duration-500 tracking-tight">{item.action}</p>
                    </div>
                 </div>
                 <div className="flex flex-col items-end">
                    <span className="text-[10px] font-mono text-text-tertiary font-bold uppercase tracking-widest tabular-nums opacity-60">{item.time}</span>
                    <div className="w-10 h-1.5 bg-white/[0.05] mt-2 rounded-full overflow-hidden">
                       <motion.div 
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          className={cn(
                             "h-full origin-left",
                             item.status === 'POSITIVE' ? "bg-accent" : "bg-white/10"
                          )}
                       />
                    </div>
                 </div>
              </motion.div>
            ))}
         </div>
         
         <div className="mt-20 pt-12 border-t border-white/[0.05] flex flex-col items-center gap-6">
            <div className="flex items-center gap-3 opacity-50">
               <Terminal className="w-4 h-4 text-text-tertiary" />
               <p className="text-[10px] text-text-tertiary font-bold uppercase tracking-[0.4em]">
                  CALIBRATION ENGINE // AUDIT-READY
               </p>
            </div>
            <p className="text-sm text-text-secondary font-medium italic opacity-60 text-center max-w-xl leading-relaxed">
               "NOEMA recursively calibrates to your behavioral footprints. Every dismiss, expansion, and tracking action refines the structural relevance of your telemetry feed."
            </p>
         </div>
      </div>
    </section>
  )
}
