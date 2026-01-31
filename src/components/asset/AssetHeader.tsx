"use client"

import { motion } from 'framer-motion'
import { Share2, Star, ShieldCheck, Globe, Command } from 'lucide-react'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { intelligenceService } from '@/lib/intelligence/service'
import { Asset } from '@/lib/intelligence/types'
import { useAssetDetail } from '@/hooks/useIntelligence'
import { useUserStore } from '@/store/useUserStore'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface AssetHeaderProps {
  symbol: string;
}

export function AssetHeader({ symbol }: AssetHeaderProps) {
  const { data: asset, isLoading } = useAssetDetail(symbol);
  const { isWatching, addToWatchlist, removeFromWatchlist } = useUserStore();
  
  const watching = isWatching('asset', symbol);

  const toggleWatch = () => {
    if (watching) removeFromWatchlist('asset', symbol);
    else addToWatchlist('asset', symbol);
  };

  if (isLoading) {
    return (
      <div className="w-full h-32 flex items-center justify-center opacity-20">
         <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
      </div>
    )
  }

  // Fallback if asset not found
  const displayData = asset ? {
    name: asset.name,
    chain: asset.chain,
    type: asset.sector === 'INFRA' ? 'Protocol Layer / INFRA' : `${asset.sector} Primitive`,
    status: "ACCUMULATING",
    confidence: 94
  } : {
    name: symbol.toUpperCase(),
    chain: "Cross-Chain Asset",
    type: "Asset",
    status: "STABLE",
    confidence: 85
  }

  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20 animate-fade-in">
      <div className="text-left flex-1 min-w-0">
        <div className="flex items-center gap-4 mb-6">
           <div className="px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-[0.2em] shadow-sm">
              NETWORK: <span className="text-white">{displayData.chain.toUpperCase()}</span>
           </div>
           <div className="flex items-center gap-2 px-4 py-1.5 bg-accent/5 border border-accent/10 rounded-full">
              <span className="text-[9px] font-bold text-accent uppercase tracking-[0.3em]">{displayData.type}</span>
           </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-8">
           <div className="flex items-center gap-8">
              <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/[0.1] flex items-center justify-center font-display font-bold text-3xl text-white shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                 {symbol.toUpperCase().slice(0, 2)}
              </div>
              <div className="text-left">
                 <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tighter leading-none mb-4">
                    {displayData.name}
                 </h1>
                 <div className="flex items-center gap-3">
                    <Command className="w-4 h-4 text-accent/50" />
                    <span className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-[0.4em]">{symbol} Intelligence Dossier</span>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 md:gap-10 bg-white/[0.01] border border-white/[0.05] p-8 rounded-[3rem] px-10 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-2xl rounded-full translate-x-10 -translate-y-10" />
         
         <div className="flex flex-col items-start min-w-[120px]">
            <span className="label-sm opacity-50 mb-2">Market Regime</span>
            <div className={cn(
              "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border shadow-lg",
              displayData.status === 'ROTATING' ? "bg-accent/10 border-accent/20 text-accent font-bold" : 
              displayData.status === 'ACCUMULATING' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" :
              "bg-error/10 border-error/20 text-error"
            )}>
               {displayData.status}
            </div>
         </div>

         <div className="w-[px] h-12 bg-white/[0.05] hidden lg:block" />

         <div className="flex flex-col items-start min-w-[180px]">
            <span className="label-sm opacity-50 mb-2">Confidence Score</span>
            <div className="flex items-center gap-4 w-full">
               <span className="text-4xl font-display font-bold text-white tracking-tighter tabular-nums">{displayData.confidence}%</span>
               <div className="flex-1 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${displayData.confidence}%` }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="h-full bg-accent shadow-[0_0_15px_rgba(59,130,246,0.3)]" 
                  />
               </div>
            </div>
         </div>

         <div className="flex items-center gap-3 lg:ml-6 border-l border-white/[0.05] pl-6 lg:pl-10">
            <button 
              onClick={toggleWatch}
              className={cn(
                "p-3.5 rounded-2xl border transition-all shadow-xl group/btn",
                watching ? "bg-accent border-accent text-white" : "bg-white/[0.02] border-white/[0.05] text-text-tertiary hover:text-white hover:bg-white/[0.06] hover:border-white/[0.1]"
              )}
            >
               <Star className={cn("w-5 h-5 group-hover/btn:scale-110 transition-transform", watching && "fill-current")} />
            </button>
            <button className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-text-tertiary hover:text-white transition-all hover:bg-white/[0.06] hover:border-white/[0.1] shadow-xl group/btn">
               <Share2 className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
            </button>
         </div>
      </div>
    </div>
  )
}
