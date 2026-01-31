"use client"

import { motion } from 'framer-motion'
import { ShieldCheck, Share2, Star, UserCircle2, Fingerprint, Command, Activity, Cpu, Globe } from 'lucide-react'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { intelligenceService } from '@/lib/intelligence/service'
import { Entity } from '@/lib/intelligence/types'
import { useEntityDetail } from '@/hooks/useIntelligence'
import { useUserStore } from '@/store/useUserStore'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function EntityHeader({ id }: { id: string }) {
  const { data: entity, isLoading } = useEntityDetail(id);
  const { isWatching, addToWatchlist, removeFromWatchlist } = useUserStore();
  
  const watching = isWatching('entity', id);

  const toggleWatch = () => {
    if (watching) removeFromWatchlist('entity', id);
    else addToWatchlist('entity', id);
  };

  if (isLoading) {
    return (
      <div className="w-full h-48 flex items-center justify-center opacity-20 border border-white/5 rounded-[3rem] mb-20 bg-white/[0.01]">
         <Cpu className="w-8 h-8 animate-pulse text-indigo-500" />
      </div>
    )
  }

  const displayData = entity ? {
    label: entity.name,
    type: entity.type.replace('_', ' '),
    address: entity.address || id,
    confidence: entity.confidence, // already handled as percentage in mock or fractional? 
                                   // Actually in types it says number, in mock it's 94, 88 etc.
    tags: entity.tags,
    wallets: entity.wallets || []
  } : {
    label: id.length > 20 ? `${id.slice(0, 6)}...${id.slice(-4)}` : id,
    type: "Behavioral Discovery",
    address: id,
    confidence: 82,
    tags: ["Unlabeled Cluster", "Active"],
    wallets: []
  }

  return (
    <div className="relative mb-24 animate-fade-in group">
      {/* Structural Backdrop Layer */}
      <div className="absolute inset-0 bg-indigo-500/[0.02] blur-[120px] pointer-events-none -z-10" />
      
      <div className="flex flex-col xl:flex-row xl:items-stretch justify-between gap-10">
        
        {/* Left Section: Core Identity */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-4">
               <div className="px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-[0.3em] shadow-lg shadow-indigo-500/5">
                  ENTITY: <span className="text-white">{displayData.address}</span>
               </div>
               <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-xl group-hover:bg-white/[0.06] transition-all">
                  <Activity className="w-3.5 h-3.5 text-text-tertiary" />
                  <span className="text-[9px] font-bold text-text-tertiary uppercase tracking-[0.3em] font-mono">{displayData.type}</span>
               </div>
            </div>

            <div className="flex flex-col md:flex-row items-start gap-10">
               <div className="w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/20 via-transparent to-transparent border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-[0_20px_40px_rgba(79,70,229,0.1)] relative overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <ShieldCheck className="w-12 h-12" />
               </div>
               <div className="text-left">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tighter leading-none mb-6">
                     {displayData.label}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 py-1">
                     <div className="flex items-center gap-2.5 px-3 py-1.5 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                        <Fingerprint className="w-4 h-4 text-indigo-400" />
                        <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Verified behavioral Signature</span>
                     </div>
                     <div className="w-1 h-1 rounded-full bg-white/10" />
                     <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-widest opacity-40">Cluster Nodes:</span>
                        <div className="flex -space-x-2">
                           {displayData.wallets.map((w, i) => (
                             <div 
                               key={i} 
                               title={`${w.chain}: ${w.address}`}
                               className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[8px] font-bold text-white hover:z-10 hover:border-indigo-500/50 cursor-help transition-all"
                             >
                               {w.chain.slice(0, 1)}
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Section: Quantitative Scoring Card */}
        <div className="xl:w-[480px] shrink-0">
          <div className="glass-card h-full p-10 lg:p-12 rounded-[3.5rem] border border-white/[0.08] bg-white/[0.01] hover:bg-white/[0.02] shadow-3xl relative overflow-hidden backdrop-blur-3xl transition-all duration-700 flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/[0.03] blur-3xl rounded-full translate-x-20 -translate-y-20 pointer-events-none" />
            
            <div className="flex items-start justify-between mb-12">
               <div className="flex flex-col items-start">
                  <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.3em] mb-4 opacity-40 font-mono">Pattern Identification</span>
                  <div className="px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                     {displayData.tags[0]}
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <button 
                    onClick={toggleWatch}
                    className={cn(
                      "p-3.5 rounded-2xl border transition-all shadow-xl group/btn active:scale-95",
                      watching ? "bg-indigo-500 border-indigo-500 text-white" : "bg-white/[0.03] border-white/[0.05] text-text-tertiary hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15]"
                    )}
                  >
                     <Star className={cn("w-5 h-5 group-hover/btn:scale-110 transition-all", watching && "fill-current")} />
                  </button>
                  <button className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-text-tertiary hover:text-white transition-all hover:bg-white/[0.08] hover:border-white/[0.15] shadow-xl group/btn active:scale-95">
                     <Share2 className="w-5 h-5 group-hover/btn:scale-110 transition-all" />
                  </button>
               </div>
            </div>

            <div className="space-y-6">
               <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.3em] opacity-40 font-mono">Clustering Confidence</span>
                  <span className="text-4xl font-display font-bold text-white tracking-tighter tabular-nums">{displayData.confidence.toFixed(1)}%</span>
               </div>
               <div className="h-3 w-full bg-white/[0.05] rounded-full overflow-hidden border border-white/[0.05]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${displayData.confidence}%` }}
                    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 shadow-[0_0_25px_rgba(99,102,241,0.6)]" 
                  />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
