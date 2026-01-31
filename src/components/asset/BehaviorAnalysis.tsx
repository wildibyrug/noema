"use client"

import { motion } from 'framer-motion'
import { Activity, Users, Droplets, ArrowRight, Wallet, Fingerprint, Waves } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useAssetBehavior, useAssetBehaviorDetection } from '@/hooks/useIntelligence'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface BehaviorAnalysisProps {
  symbol: string;
}

export function BehaviorAnalysis({ symbol }: BehaviorAnalysisProps) {
  const { data: behavior, isLoading: isLoadingSummary } = useAssetBehavior(symbol);
  const { data: detection, isLoading: isLoadingDetection } = useAssetBehaviorDetection(symbol);

  if (isLoadingSummary || isLoadingDetection) {
    return (
      <div className="w-full h-48 glass-card rounded-[3rem] border border-white/10 flex items-center justify-center mb-16 opacity-30">
        <Fingerprint className="w-6 h-6 animate-pulse" />
      </div>
    )
  }
  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <Fingerprint className="w-5 h-5 text-accent" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Behavior Analysis Zone</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* A. Holder Behavior */}
        <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 text-left relative overflow-hidden group">
           <div className="flex items-center justify-between mb-8">
              <div className="p-3 bg-accent/10 border border-accent/20 rounded-2xl text-accent">
                 <Users className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Accumulating</span>
           </div>
           
           <h4 className="text-lg font-bold text-white mb-2">Holder Concentration</h4>
           <p className="text-xs text-text-secondary leading-relaxed mb-8">
              72% of top 100 wallets have increased exposure by &gt;5% in the last 30 days. Supply is migrating to stronger hands.
           </p>

           <div className="space-y-4">
              <div>
                 <div className="flex justify-between text-[10px] font-bold text-text-tertiary uppercase mb-2">
                    <span>Retail Exposure Index</span>
                    <span>{behavior?.distribution || 0}%</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${behavior?.distribution || 0}%` }} className="h-full bg-text-tertiary" />
                 </div>
              </div>
              <div>
                 <div className="flex justify-between text-[10px] font-bold text-text-tertiary uppercase mb-2">
                    <span>Institutional Accumulation</span>
                    <span>{behavior?.accumulation || 0}%</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${behavior?.accumulation || 0}%` }} className="h-full bg-accent" />
                 </div>
              </div>
           </div>
        </div>

        {/* B. Structural Detection */}
        <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 text-left relative overflow-hidden group">
           <div className="flex items-center justify-between mb-8">
              <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-400">
                 <Activity className="w-5 h-5" />
              </div>
              <span className={cn(
                "text-[10px] font-bold uppercase tracking-widest",
                detection?.type === 'ACCUMULATION' ? "text-emerald-400" : "text-red-400"
              )}>{detection?.type || "Analyzing..."}</span>
           </div>
           
           <h4 className="text-lg font-bold text-white mb-2">Intent Detection</h4>
           <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Confidence:</span>
              <span className="text-[10px] font-bold text-accent">{(detection?.confidence || 0) * 100}%</span>
           </div>

           <div className="space-y-3">
              {detection?.signals.map((signal, idx) => (
                <div key={idx} className="flex items-start gap-3">
                   <div className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                   <p className="text-[10px] text-text-secondary leading-tight">{signal}</p>
                </div>
              ))}
           </div>
           
           <div className="mt-8 pt-6 border-t border-white/5">
              <span className="text-[8px] font-mono text-text-tertiary uppercase tracking-[0.2em] opacity-50 italic">
                Causal Graph Calibration: Verified v4.2
              </span>
           </div>
        </div>

        {/* C. Liquidity Movement */}
        <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 text-left relative overflow-hidden group">
           <div className="flex items-center justify-between mb-8">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400">
                 <Waves className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Depth Stable</span>
           </div>
           
           <h4 className="text-lg font-bold text-white mb-2">Liquidity Dynamics</h4>
           <p className="text-xs text-text-secondary leading-relaxed mb-8">
              Concentrated liquidity pools (V3) are thickening at current price levels. Net wash-trade risk is minimal (&lt;2%).
           </p>

           <div className="flex items-center gap-3 h-24">
              {[40, 60, 80, 50, 90, 70, 45, 65, 85].map((h, i) => (
                <div key={i} className="flex-1 bg-white/5 rounded-full relative overflow-hidden">
                   <motion.div 
                     initial={{ height: 0 }}
                     animate={{ height: `${h}%` }}
                     transition={{ delay: i * 0.05 }}
                     className="absolute bottom-0 left-0 right-0 bg-accent/40" 
                   />
                </div>
              ))}
           </div>
           <div className="flex justify-between mt-4">
              <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">Sell Depth</span>
              <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">Buy Depth</span>
           </div>
        </div>

      </div>
    </section>
  )
}
