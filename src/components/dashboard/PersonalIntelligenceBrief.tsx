"use client"

import { motion } from 'framer-motion'
import { Activity, ShieldCheck, Sparkles, Command } from 'lucide-react'
import { useState, useEffect } from 'react'
import { intelligenceService } from '@/lib/intelligence/service'
import { useUserDashboard } from '@/hooks/useIntelligence'

export function PersonalIntelligenceBrief() {
  const { data: brief, isLoading } = useUserDashboard();

  if (isLoading || !brief) {
    return (
      <div className="w-full h-48 mb-10 glass-card rounded-[2.5rem] border border-white/[0.05] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 opacity-20">
           <div className="w-6 h-6 rounded-full border-2 border-accent border-t-transparent animate-spin" />
           <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Generating Live Brief...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="mb-10">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card p-10 lg:p-14 rounded-[3rem] border border-white/[0.05] bg-gradient-to-br from-white/[0.02] to-transparent relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/[0.03] blur-[120px] -z-10" />
        
        <div className="flex flex-col lg:flex-row gap-12 lg:items-center">
          <div className="flex-1 text-left">
            <div className="flex items-center gap-4 mb-8">
               <div className="flex items-center gap-2 px-3 py-1 bg-accent/5 border border-accent/20 rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">Operational Pulse</span>
               </div>
               <div className="h-[1px] w-12 bg-white/[0.05]" />
               <span className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-widest opacity-40">Session ID: Intel-Alpha-4</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.15] mb-12">
              {brief.headline}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="flex gap-6 items-start group">
                <div className="p-3.5 bg-white/[0.03] rounded-2xl border border-white/[0.06] text-accent group-hover:border-accent/40 transition-all shadow-xl shadow-black/20">
                  <Activity className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="label-sm block mb-2 opacity-50">Market Regime</span>
                  <p className="text-lg font-bold text-white tracking-tight">{brief.regime}</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start group">
                <div className="p-3.5 bg-white/[0.03] rounded-2xl border border-white/[0.06] text-accent group-hover:border-accent/40 transition-all shadow-xl shadow-black/20">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="label-sm block mb-2 opacity-50">Defensive Awareness</span>
                  <p className="text-lg font-bold text-white tracking-tight">{brief.risk}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-[0.3em] text-text-tertiary opacity-60">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>Calibrated to personalized exposure matrix</span>
           </div>
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 font-mono text-[11px]">
                 <span className="text-text-tertiary uppercase tracking-widest font-bold opacity-40">Telemetry Confidence:</span>
                 <span className="text-accent font-bold text-base tabular-nums">{brief.trust}%</span>
              </div>
              <div className="h-4 w-[1px] bg-white/[0.05]" />
              <div className="flex items-center gap-2">
                 <Command className="w-3.5 h-3.5 text-text-tertiary opacity-30" />
                 <span className="text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-widest">Verifiable On-Chain</span>
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  )
}
