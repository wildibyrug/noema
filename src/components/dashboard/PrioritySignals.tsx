"use client"

import { motion } from 'framer-motion'
import { ChevronRight, Filter, AlertCircle, Info, Zap, Command } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { intelligenceService } from '@/lib/intelligence/service'
import { IntelligenceSignal } from '@/lib/intelligence/types'
import { useLatestSignals } from '@/hooks/useIntelligence'
import Link from 'next/link'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function PrioritySignals() {
  const { data: signalData, isLoading } = useLatestSignals();
  const signals = signalData || [];

  if (isLoading && signals.length === 0) {
    return (
      <div className="w-full h-64 flex flex-col items-center justify-center opacity-20 border border-white/[0.05] rounded-[2rem] mb-20">
         <div className="w-6 h-6 rounded-full border-2 border-accent border-t-transparent animate-spin mb-4" />
         <span className="mono-xs">Prioritizing Intelligence...</span>
      </div>
    )
  }

  return (
    <div className="mb-24">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-xl bg-accent/5 border border-accent/10 flex items-center justify-center shadow-lg shadow-accent/5">
            <Zap className="w-4 h-4 text-accent" />
          </div>
          <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.3em] text-left">Priority Intelligence Feed</h3>
        </div>
        <button className="text-[10px] font-bold text-text-tertiary hover:text-white transition-all uppercase tracking-[0.2em] flex items-center gap-3 group">
           <Filter className="w-3.5 h-3.5 group-hover:text-accent transition-colors" /> Personalize Synthesis
        </button>
      </div>

      <div className="space-y-4">
        {signals.map((signal, i) => (
          <motion.div 
            key={signal.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-all rounded-[2rem] blur-2xl -z-10" />
            
            {/* Clickable Card Area */}
            <Link 
              href={`/signal/${signal.id}`}
              className="glass-card interactive-item p-6 lg:p-8 rounded-[2.5rem] bg-white/[0.01] hover:bg-white/[0.05] flex items-center gap-8 relative z-10 border-white/[0.05] hover:border-accent/30 transition-all duration-500 block"
            >
               <div className={cn(
                 "w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 shadow-2xl transition-transform group-hover:scale-110",
                 signal.severity === 'CRITICAL' ? "bg-red-500/[0.03] border-red-500/20 text-red-500 shadow-red-500/5 group-hover:bg-red-500/10" : 
                 signal.severity === 'HIGH' ? "bg-orange-500/[0.03] border-orange-500/20 text-orange-500 shadow-orange-500/5 group-hover:bg-orange-500/10" : "bg-accent/[0.03] border-accent/20 text-accent shadow-accent/5 group-hover:bg-accent/10"
               )}>
                  {signal.severity === 'CRITICAL' ? <AlertCircle className="w-6 h-6" /> : <Info className="w-6 h-6" />}
               </div>

               <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center gap-4 mb-2">
                    <h4 className="text-xl font-display font-bold text-white tracking-tight truncate group-hover:text-accent transition-colors duration-300">{signal.title}</h4>
                    <span className="text-[10px] font-mono font-bold text-text-tertiary uppercase ml-auto opacity-40 group-hover:opacity-100 transition-opacity bg-white/5 px-2 py-0.5 rounded-md">{signal.timestamp}</span>
                  </div>
                  <p className="text-sm font-medium text-text-secondary leading-relaxed line-clamp-2 opacity-60 group-hover:opacity-100 transition-all duration-300">
                    &ldquo;{signal.summary}&rdquo;
                  </p>
               </div>

               <div className="flex items-center gap-12 pl-12 hidden lg:flex border-l border-white/[0.05]">
                  <div className="flex flex-col items-end min-w-[120px]">
                     <span className="label-sm opacity-40 mb-1.5">Impact Scope</span>
                     <div className="flex gap-2">
                        {signal.relatedAssets.slice(0, 2).map(asset => (
                          <span key={asset} className="text-[10px] font-mono font-bold text-white bg-white/[0.05] border border-white/[0.08] px-2 py-0.5 rounded-md uppercase tracking-tighter group-hover:border-white/20 transition-colors">{asset}</span>
                        ))}
                     </div>
                  </div>
                  <div className="p-3 bg-white/[0.02] border border-white/[0.05] hover:bg-accent hover:border-accent hover:text-white rounded-xl transition-all shadow-xl group-hover:translate-x-1">
                    <ChevronRight className="w-5 h-5 text-text-tertiary group-hover:text-white transition-all" />
                  </div>
               </div>
            </Link>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 flex justify-center">
         <button className="flex items-center gap-3 text-[10px] font-bold text-text-tertiary hover:text-white transition-all uppercase tracking-[0.4em] group">
            <div className="h-[px] w-8 bg-white/10 group-hover:w-12 group-hover:bg-accent transition-all" />
            Historical Awareness Registry
            <div className="h-[px] w-8 bg-white/10 group-hover:w-12 group-hover:bg-accent transition-all" />
         </button>
      </div>
    </div>
  )
}
