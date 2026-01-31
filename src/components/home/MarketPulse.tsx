"use client"

import { motion } from 'framer-motion'
import { Activity, ShieldAlert, Command } from 'lucide-react'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { intelligenceService } from '@/lib/intelligence/service'
import { useMarketSummary } from '@/hooks/useIntelligence'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface MarketPulseProps {
  mode?: 'NORMAL' | 'ALERT';
}

export function MarketPulse({ mode = 'NORMAL' }: MarketPulseProps) {
  const isAlert = mode === 'ALERT';
  const { data: summary, isLoading } = useMarketSummary();

  if (isLoading || !summary) {
    return (
      <div className="w-full h-48 flex items-center justify-center glass-card rounded-[3rem] border border-white/[0.05] mb-16 opacity-30">
        <Activity className="w-8 h-8 animate-pulse" />
      </div>
    )
  }

  const pulse = {
    regime: isAlert ? "Extreme Stress" : summary.regime,
    summary: isAlert 
      ? "Market structure is under significant pressure driven by coordinated treasury exits." 
      : summary.summary,
    confidence: summary.confidence
  };

  return (
    <section className="w-full mb-16">
      <motion.div 
        key={mode}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn(
          "glass-card p-10 lg:p-14 rounded-[3.5rem] border transition-all duration-300 relative overflow-hidden group shadow-2xl shadow-black/50",
          isAlert ? "border-orange-500/20 bg-orange-500/[0.03]" : "border-white/[0.05] bg-white/[0.01]"
        )}
      >
        {/* Decorative elements */}
        <div className={cn(
          "absolute -top-32 -right-32 w-[30rem] h-[30rem] blur-[150px] opacity-10 rounded-full transition-colors duration-700",
          isAlert ? "bg-orange-600" : "bg-accent"
        )} />
        
        <div className="relative z-10 flex flex-col items-start gap-12">
          <div className="flex flex-wrap items-center justify-between w-full gap-8">
             <div className="flex items-center gap-6">
                <div className={cn(
                  "px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] border shadow-lg",
                  isAlert ? "bg-orange-500/10 border-orange-500/20 text-orange-400" : "bg-accent/10 border-accent/20 text-accent"
                )}>
                   Market Regime: <span className="text-white">{pulse.regime}</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 bg-white/[0.03] border border-white/[0.05] rounded-full">
                   <div className={cn("w-1.5 h-1.5 rounded-full", isAlert ? "bg-orange-500 animate-pulse" : "bg-accent")} />
                   <span className="text-[10px] font-mono text-text-tertiary uppercase tracking-widest font-bold">
                      Telemetry Confidence: <span className="text-white">{pulse.confidence}</span>
                   </span>
                </div>
             </div>
             <div className="text-[10px] font-mono text-text-tertiary font-bold tracking-[0.3em] opacity-30 uppercase">
                Synchronized: 12m ago
             </div>
          </div>

          <div className="max-w-5xl text-left">
            <h2 className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
               <Command className="w-3.5 h-3.5" />
               Consolidated Behavioral Intelligence:
            </h2>
            <p className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-white leading-[1.2] tracking-tight transition-all duration-500 group-hover:text-accent">
              &ldquo;{pulse.summary}&rdquo;
            </p>
          </div>
          
          <div className="flex items-center gap-8 pt-6">
             <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                   <div key={i} className="w-10 h-10 rounded-2xl border-2 border-background bg-surface-highlight flex items-center justify-center shadow-2xl">
                      <div className={cn("w-full h-full rounded-2xl", isAlert ? "bg-orange-500/10" : "bg-accent/20")} />
                   </div>
                ))}
             </div>
             <div className="flex flex-col items-start">
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Collective Verification</span>
                <span className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-0.5">
                   Synthesized from 12 active behavioral clusters
                </span>
             </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
