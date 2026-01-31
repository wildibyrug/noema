"use client"

import { motion } from 'framer-motion'
import { Activity, Command } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useCapitalFlow } from '@/hooks/useIntelligence'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function CapitalFlow() {
  const { data: flows, isLoading } = useCapitalFlow();

  if (isLoading || !flows) {
    return (
      <div className="w-full h-48 flex items-center justify-center opacity-20 border border-white/[0.05] rounded-[3rem] mb-24">
         <Activity className="w-6 h-6 animate-pulse" />
      </div>
    )
  }

  return (
    <section className="mb-32">
       <div className="flex items-center gap-4 mb-14">
          <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-accent">
             <Activity className="w-5 h-5" />
          </div>
          <div className="text-left">
             <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Capital Intent Monitoring</h2>
             <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-60">Cross-Chain Structural Flow 24H</p>
          </div>
          <div className="flex-1 h-[px] bg-white/[0.05] ml-8" />
       </div>
       
       <div className="glass-card p-10 lg:p-14 rounded-[3.5rem] border border-white/[0.05] bg-white/[0.01] shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 left-0 w-64 h-64 bg-accent/[0.02] blur-[100px] -z-10" />
         
         <div className="space-y-10 max-w-5xl mx-auto">
           {flows.map((flow, i) => (
             <motion.div 
               key={flow.name} 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
               className="flex flex-col sm:flex-row sm:items-center gap-8 group"
             >
               <div className="w-full sm:w-64">
                  <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest opacity-40 block mb-1">Source Node</span>
                  <div className="text-sm font-bold text-white uppercase tracking-widest group-hover:text-accent transition-colors duration-500">{flow.name}</div>
               </div>
               
               <div className="flex-1 h-12 bg-white/[0.02] rounded-2xl border border-white/[0.05] relative flex items-center overflow-hidden transition-all duration-500 group-hover:border-white/[0.12] group-hover:bg-white/[0.04]">
                  {/* Center line with glow */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/[0.1] z-10 shadow-[0_0_10px_white]" />
                  
                  {flow.type === 'inflow' ? (
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${flow.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                      className="absolute left-1/2 h-full bg-emerald-500/[0.1] border-r border-emerald-500/30 group-hover:bg-emerald-500/[0.15] transition-all"
                    >
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent to-emerald-500/10" />
                       <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-emerald-400 tabular-nums">+{flow.value}M</span>
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.abs(flow.value)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                      className="absolute right-1/2 h-full bg-red-500/[0.1] border-l border-red-500/30 group-hover:bg-red-500/[0.15] transition-all"
                    >
                       <div className="absolute inset-0 bg-gradient-to-l from-transparent to-red-500/10" />
                       <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-red-400 tabular-nums">{flow.value}M</span>
                    </motion.div>
                  )}
               </div>
             </motion.div>
           ))}
         </div>

         <div className="mt-16 pt-10 border-t border-white/[0.05] flex items-center justify-between opacity-50">
            <div className="flex items-center gap-3">
               <Command className="w-3.5 h-3.5" />
               <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Verification Protocol Active</span>
            </div>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/40" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">Outflow Intent</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500/40" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">Inflow Intent</span>
               </div>
            </div>
         </div>
       </div>
    </section>
  )
}
