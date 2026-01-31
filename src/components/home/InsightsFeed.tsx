"use client"

import { useState, useEffect } from 'react'
import { ArrowRight, ChevronDown, CheckCircle2, Fingerprint, Command } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { motion, AnimatePresence } from 'framer-motion'
import { intelligenceService } from '@/lib/intelligence/service'
import { IntelligenceSignal } from '@/lib/intelligence/types'
import { useLatestSignals } from '@/hooks/useIntelligence'
import { useIntelligenceStore } from '@/store/useIntelligenceStore'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function InsightsFeed() {
  const insights = useIntelligenceStore(state => state.signals) || []
  const { isLoading } = useLatestSignals()
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  if (isLoading && insights.length === 0) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center opacity-20">
         <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin mb-4" />
         <span className="mono-xs">Synthesizing Deep Strategic Insights...</span>
      </div>
    )
  }

  return (
    <section className="mb-32">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent shadow-xl shadow-accent/5">
            <Fingerprint className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Causal Awareness Engine</h2>
            <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-60">Strategic Multi-Factor Analysis</p>
          </div>
        </div>
        <Link href="/news" className="text-[10px] font-bold text-text-tertiary hover:text-white transition-all duration-200 uppercase tracking-[0.3em] flex items-center gap-4 group">
          Intelligence Registry <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="space-y-6">
        {insights.map((insight, i) => {
          const isExpanded = expandedId === insight.id
          
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.3, ease: "easeOut" }}
              className="group"
            >
                <div 
                  onClick={() => toggleExpand(insight.id)}
                  className={cn(
                    "glass-card p-10 lg:p-12 rounded-[3.5rem] transition-all duration-200 cursor-pointer border border-white/[0.05] bg-white/[0.01] relative overflow-hidden active:scale-[0.99]",
                    isExpanded ? "bg-white/[0.03] border-white/[0.12] shadow-premium" : "hover:bg-white/[0.04] hover:border-white/[0.12]"
                  )}
                >
               {/* Background Glow on Expand */}
               <AnimatePresence>
                 {isExpanded && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     transition={{ duration: 0.2 }}
                     className="absolute inset-0 bg-accent/[0.02] blur-[100px] pointer-events-none -z-10" 
                   />
                 )}
               </AnimatePresence>

               {/* Header Row */}
               <div className="flex items-start justify-between">
                 <div className="flex items-start gap-10 flex-1 min-w-0">
                    <div className={cn(
                      "w-1.5 h-16 rounded-full shrink-0 transition-all duration-300",
                      insight.severity === 'CRITICAL' ? "bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]" : 
                      insight.severity === 'HIGH' ? "bg-accent shadow-[0_0_20px_rgba(59,130,246,0.4)]" : "bg-white/20"
                    )} />
                    
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-accent py-1 px-4 bg-accent/5 rounded-full border border-accent/10 whitespace-nowrap">
                           {insight.type}
                        </span>
                        <div className="flex items-center gap-2 mono-xs opacity-40">
                           <CheckCircle2 className="w-3.5 h-3.5" />
                           Multi-Node Corroboration
                        </div>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 leading-tight tracking-tight group-hover:text-accent transition-colors duration-200">
                         {insight.title}
                      </h3>
                      <p className="text-base font-medium text-text-secondary leading-relaxed max-w-5xl opacity-70 group-hover:opacity-100 transition-opacity duration-200">
                        {insight.summary}
                      </p>
                    </div>
                 </div>
                 
                 <div className="flex flex-col items-end gap-6 shrink-0 ml-10">
                    <div className="flex flex-col items-end">
                       <span className="label-sm opacity-40 mb-2">Confidence</span>
                       <div className="flex gap-1.5">
                         {[1, 2, 3, 4].map(bar => (
                           <div key={bar} className={cn(
                             "w-1.5 h-4 rounded-full transition-all duration-300",
                             (insight.confidence / 25) >= bar
                               ? (insight.severity === 'CRITICAL' ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-accent shadow-[0_0_10px_rgba(59,130,246,0.5)]")
                               : "bg-white/[0.05]"
                           )} 
                           style={{ opacity: 0.3 + (bar * 0.2) }}
                           />
                         ))}
                       </div>
                    </div>
                    <div className={cn(
                       "w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-200",
                       isExpanded ? "rotate-180 bg-white border-white text-background" : "group-hover:border-white/20 text-text-tertiary"
                    )}>
                       <ChevronDown className="w-5 h-5" />
                    </div>
                 </div>
               </div>

               {/* Deep Reasoning Expanded State */}
               <AnimatePresence>
                 {isExpanded && (
                   <motion.div
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: 'auto', opacity: 1 }}
                     exit={{ height: 0, opacity: 0 }}
                     transition={{ duration: 0.25, ease: "circOut" }}
                     className="overflow-hidden"
                   >
                     <div className="pt-12 mt-12 border-t border-white/[0.05]">
                        <div className="flex items-center gap-4 mb-10">
                           <Command className="w-4 h-4 text-accent/60" />
                           <span className="text-[10px] font-bold text-accent font-mono uppercase tracking-[0.4em]">Intelligence Verification Path</span>
                        </div>
                        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-10">
                          {insight.explanation.map((step, idx) => (
                            <div key={idx} className="relative p-8 rounded-3xl bg-black/40 border border-white/[0.03] group/step hover:border-accent/30 transition-all duration-300">
                               <div className="absolute -top-3 -left-3 w-8 h-8 rounded-xl bg-background border border-white/[0.08] flex items-center justify-center text-[10px] font-mono font-bold text-accent shadow-2xl">
                                  0{idx + 1}
                               </div>
                               <p className="text-xs font-medium text-text-secondary leading-relaxed opacity-80 group-hover/step:opacity-100 transition-opacity duration-200">
                                  {step}
                                </p>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-16 pt-12 mt-10 border-t border-white/[0.05]">
                           <div className="flex flex-col gap-2">
                              <span className="label-sm opacity-40">Observation Anchor</span>
                              <span className="text-sm font-bold text-white tracking-tight">Verified On-Chain Behavioral Map v2</span>
                           </div>
                           <div className="flex flex-col gap-2">
                              <span className="label-sm opacity-40">Related Awareness Nodes</span>
                              <div className="flex gap-3">
                                 {insight.relatedAssets.map(r => (
                                   <span key={r} className="text-[10px] font-bold py-1 px-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-text-secondary hover:text-white hover:border-white/20 transition-all duration-200">{r}</span>
                                 ))}
                              </div>
                           </div>
                        </div>
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
