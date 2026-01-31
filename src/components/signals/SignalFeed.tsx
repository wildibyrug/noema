"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { Radar, Cpu, Activity, EyeIcon, Settings2, ChevronRight, Lock, Command, ChevronDown, Zap, Radio } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { ProModal } from '@/components/home/ProModal'
import { useIntelligenceStore } from '@/store/useIntelligenceStore'
import { useUIStore } from '@/store/useUIStore'
import { useLatestSignals } from '@/hooks/useIntelligence'
import { IntelligenceSignal } from '@/lib/intelligence/types'
import { CHAINS } from '@/components/shared/ChainSelector'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function SignalFeed({ isCompact = false }: { isCompact?: boolean }) {
  const [isProModalOpen, setIsProModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<string | 'ALL'>('ALL')
  const [confidenceThreshold, setConfidenceThreshold] = useState(0)
  
  const signals = useIntelligenceStore(state => state.signals) || [];
  const selectedChain = useUIStore(state => state.selectedChain);
  const [isLoading, setIsLoading] = useState(false);

  // Memoize filtered signals to avoid re-calculating on every render if possible
  // but for now let's just ensure it's clean
  const filteredSignals = signals.filter(s => {
    if (!s) return false;
    const matchesTab = activeTab === 'ALL' || (s.type && s.type.toUpperCase().includes(activeTab));
    const matchesConfidence = (s.confidence || 0) >= confidenceThreshold;
    const matchesChain = selectedChain === 'ALL' || (s.affectedChains && s.affectedChains.includes(selectedChain));
    return matchesTab && matchesConfidence && matchesChain;
  });

  if (isLoading && signals.length === 0) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center opacity-30">
        <Radar className="w-8 h-8 animate-pulse mb-4 text-accent" />
        <span className="mono-xs">Synchronizing Intelligence Path...</span>
      </div>
    )
  }

  return (
    <section className={cn("relative w-full", !isCompact && "mt-12")}>
      {!isCompact && (
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-10">
          <div className="flex items-center gap-6">
            <div className="relative group/icon">
              <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full group-hover:bg-accent/40 transition-all duration-700" />
              <div className="relative p-5 bg-gradient-to-br from-accent/10 to-transparent rounded-[1.5rem] border border-accent/20 shadow-premium backdrop-blur-sm">
                 <Radio className="w-8 h-8 text-accent animate-pulse" strokeWidth={1.5} />
              </div>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-4 mb-2">
                <h2 className="text-5xl font-display font-bold text-white tracking-tighter">Signal Engine</h2>
                <div className="px-3.5 py-1.5 bg-accent/10 border border-accent/20 rounded-full flex items-center gap-2.5 backdrop-blur-md">
                  <div className="w-2 h-2 rounded-full bg-accent animate-ping shadow-[0_0_12px_rgba(58,111,247,0.8)]" />
                  <span className="text-[9px] font-bold text-accent uppercase tracking-[0.25em]">Cortex Active</span>
                </div>
              </div>
              <p className="text-[10px] text-text-tertiary font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                <Activity className="w-3 h-3 opacity-50" /> Live Detection // {filteredSignals.length} Active Intelligence Vectors
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
             <div className="flex items-center gap-4 bg-white/[0.03] border border-white/[0.05] px-4 py-2 rounded-xl">
                <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest whitespace-nowrap">Min Confidence: {confidenceThreshold}%</span>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={confidenceThreshold} 
                  onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                  className="w-24 accent-accent cursor-pointer"
                />
             </div>
             <div className="flex gap-3">
                {['ALL', 'BEHAVIOR', 'LIQUIDITY', 'ENTITY'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-150 border active:scale-95",
                      activeTab === tab 
                        ? "bg-white text-background border-white shadow-lg" 
                        : "bg-white/[0.03] border-white/[0.05] text-text-tertiary hover:border-white/[0.1] hover:text-white"
                    )}
                  >
                    {tab}
                  </button>
                ))}
             </div>
          </div>
        </div>
      )}

      <div className={cn("grid gap-10", isCompact ? "grid-cols-1" : "lg:grid-cols-12")}>
        <div className={cn(isCompact ? "col-span-1" : "lg:col-span-8", "space-y-6")}>
           {filteredSignals.length === 0 ? (
             <div className="glass-card p-20 rounded-[3rem] border border-white/[0.05] flex flex-col items-center justify-center text-center">
                <Activity className="w-12 h-12 text-white/5 mb-6" />
                <p className="text-text-tertiary font-bold uppercase text-[10px] tracking-[0.3em] max-w-xs leading-relaxed">
                   No structural changes detected within the selected parameters.
                </p>
             </div>
           ) : (
             <AnimatePresence mode='popLayout' initial={false}>
               {filteredSignals.map((signal, i) => (
                 <SignalCard key={signal.id} signal={signal} index={i} />
               ))}
             </AnimatePresence>
           )}
        </div>

        {!isCompact && (
          <div className={cn(isCompact ? "col-span-1" : "lg:col-span-4", "space-y-8 text-left")}>
             <div className="glass-card p-8 rounded-[2.5rem] border border-accent/10 bg-accent/[0.02] shadow-2xl">
                <div className="flex items-center gap-3 mb-8">
                   <Cpu className="w-4 h-4 text-accent" />
                   <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.25em]">Cognitive Core Assets</h4>
                </div>
                <div className="space-y-6">
                   <div className="p-5 bg-black/40 rounded-2xl border border-white/[0.03]">
                      <div className="flex justify-between items-center mb-2">
                         <span className="text-[10px] text-text-tertiary font-bold uppercase tracking-widest">Behavior Nodes</span>
                         <span className="text-[10px] text-accent font-mono font-bold">14,249</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/[0.05] rounded-full overflow-hidden">
                         <motion.div initial={{ width: 0 }} whileInView={{ width: '85%' }} transition={{ duration: 0.8, ease: "circOut" }} className="h-full bg-accent" />
                      </div>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-black/40 rounded-2xl border border-white/[0.03] text-center">
                         <div className="text-[8px] text-text-tertiary uppercase font-bold mb-1.5 tracking-widest">False Positive</div>
                         <div className="text-base font-display font-bold text-emerald-400">&lt; 0.4%</div>
                      </div>
                      <div className="p-4 bg-black/40 rounded-2xl border border-white/[0.03] text-center">
                         <div className="text-[8px] text-text-tertiary uppercase font-bold mb-1.5 tracking-widest">Sync Latency</div>
                         <div className="text-base font-display font-bold text-white">42ms</div>
                      </div>
                   </div>
                </div>
             </div>

             <div className="glass-card p-8 rounded-[2.5rem] border border-white/[0.05] shadow-2xl">
                <div className="flex items-center gap-3 mb-8">
                   <Settings2 className="w-4 h-4 text-text-tertiary" />
                   <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.25em]">Telemetry Precision</h4>
                </div>
                <p className="text-[11px] font-medium text-text-tertiary leading-relaxed mb-8 italic opacity-60">
                   "Adjust the threshold of structural causality detection to calibrate your decision-making layer."
                </p>
                <div className="space-y-3">
                   <SubscribeItem label="Institutional Flows" active />
                   <SubscribeItem label="Liquidity Traps" active />
                   <SubscribeItem label="Narrative Pivots" />
                   <SubscribeItem label="Entity Watcher" isPro />
                </div>
             </div>
          </div>
        )}
      </div>

      <ProModal isOpen={isProModalOpen} onClose={() => setIsProModalOpen(false)} />
    </section>
  )
}

function SignalCard({ signal, index }: { signal: IntelligenceSignal, index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ delay: index * 0.03, duration: 0.3, ease: "easeOut" }}
      className="group relative"
      onClick={() => setIsExpanded(!isExpanded)}
    >
       <div className={cn(
         "glass-card p-8 rounded-[2.5rem] border transition-all duration-200 relative overflow-hidden bg-white/[0.01] cursor-pointer",
         signal.severity === 'CRITICAL' ? "border-red-500/20 shadow-[0_0_50px_rgba(239,68,68,0.05)]" : 
         signal.severity === 'HIGH' ? "border-orange-500/30" : "border-white/[0.05] hover:border-white/[0.12]",
         isExpanded && "bg-white/[0.03] border-white/[0.15]"
       )}>
          <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-4">
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  signal.severity === 'CRITICAL' ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" :
                  signal.severity === 'HIGH' ? "bg-orange-500" : "bg-accent"
                )} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-text-tertiary opacity-60">
                  {signal.type} // {signal.severity}
                </span>
             </div>
             <div className="flex items-center gap-4">
               <span className="text-[10px] font-mono text-text-tertiary font-bold">{signal.timestamp}</span>
               <ChevronDown className={cn("w-4 h-4 text-text-tertiary transition-transform duration-300", isExpanded && "rotate-180")} />
             </div>
          </div>

          <h3 className="text-2xl font-display font-bold text-white mb-3 tracking-tight group-hover:text-accent transition-colors duration-200">{signal.title}</h3>
          <p className="text-base font-medium text-text-secondary leading-relaxed mb-6 opacity-70 group-hover:opacity-100 transition-opacity duration-200">
            &ldquo;{signal.summary}&rdquo;
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
             {signal.affectedChains.map(chain => {
               const chainInfo = CHAINS.find(c => c.id === chain);
               return (
                 <span key={chain} className="flex items-center gap-2 px-3 py-1 bg-white/[0.03] border border-white/[0.05] rounded-full text-[9px] font-bold text-text-tertiary uppercase tracking-widest">
                   {chainInfo?.icon && <img src={chainInfo.icon} className="w-3 h-3 object-contain rounded-full" alt={chain} />}
                   {chain}
                 </span>
               );
             })}
          </div>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-white/[0.05] pt-8 mb-8"
              >
                 <div className="flex items-center gap-3 mb-6">
                   <Zap className="w-3.5 h-3.5 text-accent" />
                   <span className="text-[9px] font-bold text-accent uppercase tracking-[0.3em]">Causal reasoning Path</span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {(signal.explanation || []).map((step, idx) => (
                     <div key={idx} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-[11px] text-text-secondary leading-relaxed">
                       <span className="text-accent/40 font-mono mr-2">{idx + 1}.</span> {step}
                     </div>
                   ))}
                 </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-10 pt-8 border-t border-white/[0.05]">
             <div className="flex items-center gap-3">
                <Command className="w-3.5 h-3.5 text-text-tertiary opacity-40" />
                <div className="flex gap-2">
                   {signal.relatedAssets.map(a => (
                     <span key={a} className="text-[10px] font-mono font-bold text-white bg-white/[0.03] px-2.5 py-1 rounded-lg border border-white/[0.05]">{a}</span>
                   ))}
                </div>
             </div>
             
             <div className="ml-auto flex items-center gap-8">
                <div className="flex flex-col items-end">
                   <span className="label-sm opacity-40 mb-1">Confidence</span>
                   <span className="text-xl font-display font-bold text-accent tabular-nums">{signal.confidence.toFixed(1)}%</span>
                </div>
                <Link href="/signals" className="p-3 bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:border-accent/40 rounded-2xl transition-all duration-150 group/btn shadow-xl shadow-black/20 active:scale-90">
                   <ChevronRight className="w-5 h-5 text-white group-hover/btn:translate-x-1 transition-transform duration-200" />
                </Link>
             </div>
          </div>
       </div>
    </motion.div>
  )
}

function SubscribeItem({ label, active = false, isPro = false }: { label: string, active?: boolean, isPro?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-2xl border border-white/[0.05] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-150 group cursor-pointer active:scale-[0.98]">
       <span className={cn("text-[11px] font-bold uppercase tracking-widest transition-colors duration-150", active ? "text-white" : "text-text-tertiary")}>
         {label}
       </span>
       <div className="flex items-center gap-3">
         {isPro && (
           <span className="text-[8px] font-bold bg-accent text-white px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg shadow-accent/20">Pro</span>
         )}
         <div className={cn(
           "w-5 h-5 rounded-full border-2 transition-all duration-150",
           active ? "bg-accent border-accent" : "border-white/10 group-hover:border-white/30"
         )}>
            {active && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.15 }} className="w-full h-full flex items-center justify-center">
                 <div className="w-2 h-2 bg-white rounded-full" />
              </motion.div>
            )}
         </div>
       </div>
    </div>
  )
}
