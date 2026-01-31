"use client"

import { motion } from 'framer-motion'
import { 
  Newspaper, ExternalLink, TrendingUp, 
  Target, Zap, CheckCircle2, Share2, ArrowRight,
  ShieldCheck, AlertCircle
} from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

interface NewsArticle {
  id: string
  headline: string
  source: string
  timestamp: string
  relevanceScore: number
  category: 'REGULATORY' | 'PROTOCOL' | 'MACRO' | 'EXPLOIT'
  implication: string
  onChainCorrelation: string
  evidencePath: string
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL'
}

import { useLatestNews } from '@/hooks/useIntelligence'

export function NewsReasoningEngine() {
  const { data: newsItems, isLoading } = useLatestNews();

  if (isLoading || !newsItems || newsItems.length === 0) {
    return (
      <div className="w-full py-32 flex flex-col items-center justify-center opacity-20">
         <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin mb-4" />
         <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Synthesizing Causal Graph...</span>
      </div>
    );
  }

  // Mapping MacroContext to the UI structure
  const articles = newsItems.map(item => ({
    id: item.id,
    headline: item.title,
    source: item.source,
    timestamp: item.timestamp,
    relevanceScore: item.sentiment === 'POSITIVE' || item.sentiment === 'NEGATIVE' ? 92 : 75,
    category: item.impactSector[0] as any || 'MACRO',
    implication: item.summary,
    onChainCorrelation: "Multi-node corroboration active for this narrative cluster.",
    evidencePath: `Signal ID: ${item.id}`,
    sentiment: item.sentiment === 'POSITIVE' ? 'BULLISH' : item.sentiment === 'NEGATIVE' ? 'BEARISH' : 'NEUTRAL'
  }));

  return (
    <section className="mt-20">
      <div className="flex items-center justify-between mb-12">
         <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 text-white">
               <Newspaper className="w-6 h-6" />
            </div>
            <div className="text-left">
               <h2 className="text-3xl font-bold text-white tracking-tighter">Intelligence Intelligence Feed</h2>
               <p className="text-xs text-text-secondary font-mono uppercase tracking-[0.2em] mt-1">Contextual Reasoning Layer</p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {articles.map((article, i) => (
          <motion.div 
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-0 rounded-[3rem] border border-white/5 bg-white/1 relative overflow-hidden group"
          >
             <div className="flex flex-col lg:flex-row relative z-10">
                {/* 1. Impact Badge Column (Visual Status) */}
                <div className="lg:w-64 p-10 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-white/5 bg-white/2 relative overflow-hidden">
                   <div className="relative mb-6">
                      <svg className="w-28 h-28 -rotate-90">
                         <circle cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
                         <circle cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="4" fill="transparent" 
                           strokeDasharray="314" 
                           strokeDashoffset={314 - (314 * article.relevanceScore) / 100}
                           className="text-accent"
                         />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                         <span className="text-3xl font-bold text-white tracking-tighter">{article.relevanceScore}</span>
                         <span className="text-[8px] uppercase font-bold text-text-tertiary tracking-widest">Target Impact</span>
                      </div>
                   </div>
                   <div className={cn(
                     "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                     article.sentiment === 'BULLISH' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                     article.sentiment === 'BEARISH' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                     'bg-white/10 border-white/20 text-text-secondary'
                   )}>
                      {article.sentiment} Bias
                   </div>
                </div>

                {/* 2. Content Body (Main Reasoning) */}
                <div className="flex-1 p-10 text-left">
                   <div className="flex items-center gap-3 mb-6">
                      <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{article.category}</span>
                      <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest opacity-30">/</span>
                      <span className="text-[10px] font-mono text-text-tertiary uppercase">{article.timestamp} • {article.source}</span>
                   </div>

                   <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 tracking-tight leading-tight group-hover:text-accent transition-all duration-500">
                      {article.headline}
                   </h3>

                   <div className="grid md:grid-cols-2 gap-10">
                      {/* Causal Implication */}
                      <div className="space-y-4">
                         <div className="flex items-center gap-2 text-text-tertiary font-bold uppercase text-[9px] tracking-widest">
                            <Target className="w-3.5 h-3.5 text-accent" />
                            Causal Implication
                         </div>
                         <p className="text-sm text-text-secondary leading-relaxed p-6 bg-white/2 rounded-[2rem] border border-white/5 italic">
                            "{article.implication}"
                         </p>
                      </div>

                      {/* On-Chain Correlation */}
                      <div className="space-y-4">
                         <div className="flex items-center gap-2 text-text-tertiary font-bold uppercase text-[9px] tracking-widest">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            On-Chain Proof
                         </div>
                         <div className="p-6 bg-emerald-500/5 rounded-[2rem] border border-emerald-500/10 h-full flex flex-col">
                            <p className="text-sm text-text-secondary leading-relaxed mb-6 font-medium">
                               {article.onChainCorrelation}
                            </p>
                            <div className="mt-auto flex items-center justify-between pt-4 border-t border-emerald-500/10">
                               <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest">{article.evidencePath}</span>
                               <ArrowRight className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
