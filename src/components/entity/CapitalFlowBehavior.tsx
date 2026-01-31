"use client"

import { motion } from 'framer-motion'
import { Waves, TrendingUp, TrendingDown, Clock, Activity, BarChart3 } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useEntityBehavior } from '@/hooks/useIntelligence'
import { AdvancedBehaviorChart } from '@/components/shared/AdvancedBehaviorChart'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface CapitalFlowBehaviorProps {
  id: string;
}

export function CapitalFlowBehavior({ id }: CapitalFlowBehaviorProps) {
  const { data: behavior, isLoading } = useEntityBehavior(id);

  if (isLoading) {
    return (
      <div className="w-full h-64 glass-card rounded-[3.5rem] border border-white/[0.08] flex items-center justify-center mb-24 opacity-30">
        <Activity className="w-8 h-8 animate-pulse text-indigo-500" />
      </div>
    )
  }

  const intensityPoints = behavior?.intensity || [40, 60, 45, 80, 55, 90, 70, 85, 45, 60, 30, 20];

  return (
    <section className="mb-24">
      <div className="flex items-center gap-4 mb-10">
         <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Waves className="w-5 h-5" />
         </div>
         <div className="text-left">
            <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.35em]">Capital Flow Behavior</h2>
            <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-50">Multidimensional intent identification</p>
         </div>
         <div className="flex-1 h-[1px] bg-white/[0.05] ml-8" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Chart Card */}
        <div className="lg:col-span-8 glass-card p-10 lg:p-12 rounded-[3.5rem] border border-white/[0.08] bg-white/[0.01] text-left relative overflow-hidden group shadow-2xl">
           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/[0.02] blur-[100px] pointer-events-none" />
           
           <div className="flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
              <div>
                 <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    <h4 className="text-2xl font-display font-bold text-white tracking-tight">{behavior?.intent.replace('_', ' ') || "Analyzing Behavior..."} Detected</h4>
                 </div>
                 <p className="text-sm font-medium text-text-secondary opacity-60">{behavior?.recentActivity || "Processing live telemetry to identify structural intent."}</p>
              </div>
              <div className="flex items-center gap-5 bg-white/[0.02] border border-white/[0.08] p-5 rounded-[2rem] transition-all group-hover:bg-white/[0.04] group-hover:border-white/[0.12] shrink-0">
                 <div className="flex flex-col items-end">
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Confidence: {(behavior?.confidence || 0) * 100}%</span>
                    <span className="text-[8px] font-mono text-text-tertiary uppercase tracking-[0.2em] opacity-50">90-Day Analysis</span>
                 </div>
                 <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/5">
                    <TrendingUp className="w-6 h-6" />
                 </div>
              </div>
           </div>

            <div className="w-full">
               <AdvancedBehaviorChart data={behavior?.chartData} />
            </div>
           
           <div className="flex justify-between items-center mt-12 pt-8 border-t border-white/[0.05] px-2 text-[9px] font-bold text-text-tertiary uppercase tracking-[0.4em] opacity-40">
              <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Start of Observation</span>
              <span className="flex items-center gap-2">Live Telemetry <Activity className="w-3.5 h-3.5 animate-pulse" /></span>
           </div>
        </div>

        {/* Supporting Stat Card */}
        <div className="lg:col-span-4 space-y-8">
           <div className="glass-card p-10 rounded-[3.5rem] border border-white/[0.08] bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-700 h-full flex flex-col justify-center items-start group relative overflow-hidden shadow-2xl">
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/[0.02] blur-3xl rounded-full" />
              
              <div className="w-14 h-14 bg-white/[0.03] border border-white/[0.08] rounded-2xl flex items-center justify-center text-text-tertiary mb-8 group-hover:border-indigo-500/30 group-hover:text-indigo-400 transition-all">
                 <Clock className="w-7 h-7" />
              </div>
              
              <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.35em] mb-3 opacity-40 font-mono">Holding Duration</span>
              <div className="text-5xl font-display font-bold text-white mb-6 tracking-tighter tabular-nums group-hover:text-indigo-400 transition-colors">42.4 <span className="text-2xl text-text-tertiary font-medium">Days</span></div>
              
              <div className="p-6 bg-white/[0.03] border border-white/[0.05] rounded-[2.5rem] relative group-hover:bg-white/[0.05] transition-all">
                 <div className="absolute top-4 right-6 text-[8px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded-full">Profile Match</div>
                 <p className="text-xs font-medium text-text-secondary leading-relaxed pt-2">
                    Matches <span className="text-white">"Swing-Accumulator"</span> profile. Entity typically holds for 4-6 weeks before rotational exit signatures are detected.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}
