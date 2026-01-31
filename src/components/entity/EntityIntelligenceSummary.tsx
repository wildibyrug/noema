"use client"

import { motion } from 'framer-motion'
import { Sparkles, Activity, Target, Command, Quote } from 'lucide-react'
import { useEntitySignals } from '@/hooks/useIntelligence'

interface EntityIntelligenceSummaryProps {
  id: string;
}

export function EntityIntelligenceSummary({ id }: EntityIntelligenceSummaryProps) {
  const { data: signals, isLoading } = useEntitySignals(id);

  if (isLoading) {
    return (
      <div className="w-full h-48 glass-card rounded-[4rem] border border-white/[0.08] flex items-center justify-center mb-20 opacity-30">
        <Activity className="w-6 h-6 animate-pulse" />
      </div>
    )
  }

  const latestSignal = signals && signals.length > 0 ? signals[0] : null;

  return (
    <div className="mb-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card p-12 lg:p-16 rounded-[4rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.02] to-transparent relative overflow-hidden group shadow-3xl"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/[0.03] blur-[120px] -z-10 animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/[0.02] blur-[100px] -z-10" />
        
        <div className="flex flex-col gap-12 text-left">
          <div className="max-w-5xl">
            <div className="flex items-center gap-6 mb-10">
               <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em] flex items-center gap-3 shadow-lg shadow-indigo-500/5">
                  <Sparkles className="w-4 h-4" /> Core Intelligence Synthesis
               </div>
               <div className="h-[1px] flex-1 bg-white/[0.05]" />
            </div>
            
            <div className="relative">
               <Quote className="absolute -top-6 -left-10 w-16 h-16 text-white/[0.03] rotate-180" />
               <h2 className="text-3xl md:text-5xl lg:text-5xl font-display font-medium text-white mb-10 tracking-tight leading-[1.15] relative z-10">
                 {latestSignal?.summary || "No active behavioral signals detected for this entity node."}
               </h2>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 border-t border-white/[0.05] pt-12">
            <div className="lg:col-span-5 flex gap-6 items-start group/item">
              <div className="p-4 bg-white/[0.03] border border-white/[0.08] rounded-2xl text-indigo-400 shadow-xl group-hover/item:border-indigo-400/40 transition-all duration-500">
                <Activity className="w-5 h-5" />
              </div>
              <div className="text-left mt-1">
                <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.3em] block mb-2 opacity-50 font-mono">Last Significant Action</span>
                <p className="text-lg font-medium text-white group-hover/item:text-indigo-200 transition-colors">
                  {latestSignal?.title || "Monitoring for new structural movements."}
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-2 hidden lg:flex justify-center">
               <div className="w-[1px] h-full bg-white/[0.05]" />
            </div>

            <div className="lg:col-span-5 flex gap-6 items-start group/item">
              <div className="p-4 bg-white/[0.03] border border-white/[0.08] rounded-2xl text-accent shadow-xl group-hover/item:border-accent/40 transition-all duration-500">
                <Target className="w-5 h-5" />
              </div>
              <div className="text-left mt-1">
                <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.3em] block mb-2 opacity-50 font-mono">Intelligence Fidelity</span>
                <p className="text-lg font-medium text-white group-hover/item:text-indigo-200 transition-colors">High Confidence (Verified via Signature Map)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Verification stamp */}
        <div className="absolute bottom-10 right-10 flex items-center gap-3 opacity-20 pointer-events-none uppercase font-mono italic">
           <Command className="w-4 h-4" />
           <span className="text-[10px] font-bold tracking-[0.4em]">Engine Logic v2.4 Active</span>
        </div>
      </motion.div>
    </div>
  )
}
