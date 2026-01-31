"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Sparkles, Activity, ShieldAlert, Zap } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useAssetSignals } from '@/hooks/useIntelligence'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface AssetVerdictProps {
  symbol: string;
}

export function AssetVerdict({ symbol }: AssetVerdictProps) {
  const { data: signals, isLoading } = useAssetSignals(symbol);
  const [expanded, setExpanded] = useState(false)

  const verdict = signals && signals.length > 0 ? signals[0] : null;

  if (isLoading) {
    return (
      <div className="w-full h-32 glass-card rounded-[3rem] border border-white/10 flex items-center justify-center mb-16 opacity-30">
        <Activity className="w-6 h-6 animate-pulse" />
      </div>
    )
  }

  return (
    <section className="mb-16">
      <div className="glass-card p-0 rounded-[3rem] border border-white/10 overflow-hidden relative group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-white/20 to-accent/10" />
        
        {/* Main Verdict Block */}
        <div className="p-8 md:p-12 bg-gradient-to-br from-surface to-background relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
             <div className="flex-1 text-left">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_rgba(58,111,247,0.6)] animate-pulse"></div>
                   <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Strategic Intelligence Summary</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tighter leading-tight max-w-4xl mb-8">
                  &ldquo;{verdict?.summary || "No active structural signals detected for this asset. Monitoring for behavioral shifts."}&rdquo;
                </h2>
                
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-3 px-4 h-12 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-[10px] uppercase font-bold text-text-tertiary tracking-widest">Confidence:</span>
                    <span className="text-sm font-mono font-bold text-white">{verdict?.confidence || 85}%</span>
                  </div>
                  <div className="flex items-center gap-3 px-4 h-12 bg-white/5 rounded-2xl border border-white/5">
                    <span className="text-[10px] uppercase font-bold text-text-tertiary tracking-widest">Horizon:</span>
                    <span className="text-sm font-bold text-white">{verdict ? "Active Cycle" : "Dormant"}</span>
                  </div>
                </div>
             </div>
             
             {/* Badge/Pulse Visual */}
             <div className="hidden lg:flex flex-col items-center justify-center w-32 h-32 rounded-[2.5rem] bg-accent/5 border border-accent/20 relative group-hover:scale-105 transition-transform duration-500">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }} 
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute inset-4 rounded-[1.5rem] border border-accent/30" 
                />
                <Sparkles className="w-8 h-8 text-accent mb-2" />
                <span className="text-[8px] uppercase font-heavy font-black text-accent tracking-widest">Reasoned</span>
             </div>
          </div>
        </div>

        {/* Expandable Deep Reasoning */}
        <div className="border-t border-white/5 bg-background/50">
           <button 
             onClick={() => setExpanded(!expanded)}
             className="w-full flex items-center justify-between gap-2 px-10 py-5 text-[10px] font-bold text-text-tertiary hover:text-white transition-all uppercase tracking-widest"
           >
             <span>{expanded ? "Collapse intelligence reasoning" : "Expand full structural reasoning"}</span>
             <ChevronDown className={cn("w-4 h-4 transition-transform duration-500", expanded ? 'rotate-180' : '')} />
           </button>
           
           <AnimatePresence>
             {expanded && (
               <motion.div 
                 initial={{ height: 0, opacity: 0 }}
                 animate={{ height: 'auto', opacity: 1 }}
                 exit={{ height: 0, opacity: 0 }}
                 className="overflow-hidden border-t border-white/5"
               >
                  <div className="p-10 text-sm text-text-secondary leading-relaxed max-w-5xl mx-auto space-y-10">
                     <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-4 text-left">
                           <div className="flex items-center gap-2 mb-2 text-accent">
                              <Zap className="w-4 h-4" />
                              <span className="text-[10px] font-bold uppercase tracking-widest">Behavioral Node 01</span>
                           </div>
                           <h5 className="text-white font-bold">Smart Entity Outflows</h5>
                           <p>Detailed analysis of the 0x82... cluster shows a systematic reduction in LP exposure. This behavior historically precedes local corrections by 48-72 hours.</p>
                        </div>
                        <div className="space-y-4 text-left">
                           <div className="flex items-center gap-2 mb-2 text-warning">
                              <ShieldAlert className="w-4 h-4" />
                              <span className="text-[10px] font-bold uppercase tracking-widest">Behavioral Node 02</span>
                           </div>
                           <h5 className="text-white font-bold">Negative Sentiment Divergence</h5>
                           <p>On-chain accumulation metrics fail to correlate with recent social volume spikes, suggesting a retail-driven momentum without structural support from key actors.</p>
                        </div>
                     </div>
                  </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
