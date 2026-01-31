"use client"

import { Navbar } from '@/components/home/Navbar'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { GlobalMarketState } from '@/components/news/GlobalMarketState'
import { MacroInsight } from '@/components/news/MacroInsight'
import { CausalTimeline } from '@/components/news/CausalTimeline'
import { NewsReasoningEngine } from '@/components/news/NewsReasoningEngine'
import { MacroImpactMatrix } from '@/components/news/MacroImpactMatrix'
import { NarrativeDynamics } from '@/components/news/NarrativeDynamics'
import { MarketMisreadAlert } from '@/components/news/MarketMisreadAlert'
import { EconomicCalendar } from '@/components/news/EconomicCalendar'
import { motion } from 'framer-motion'
import { Globe, Command, Compass } from 'lucide-react'

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-background text-text-primary selection:bg-accent/20 selection:text-white pb-40 relative overflow-x-hidden">
      <AnimatedBackground />

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />

        <motion.div 
          className="pt-28 px-8 max-w-6xl mx-auto w-full flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Top Header Section */}
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="text-left">
              <div className="mb-4 flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-text-tertiary">
                 <span className="hover:text-white transition-colors cursor-pointer">Intelligence</span>
                 <span className="opacity-30">/</span>
                 <span className="text-white">Causal Reasoning Layer</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
                Causal Awareness.
              </h1>
              <p className="text-lg text-text-secondary mt-2">
                Connecting global narratives to structural on-chain reality.
              </p>
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2 bg-accent/5 border border-accent/10 rounded-full text-[10px] font-bold text-accent uppercase tracking-widest">
               <Compass className="w-3.5 h-3.5" /> Reasoning Layer Active
            </div>
          </div>

          {/* 1. Above the Fold: Macro Orientation */}
          <GlobalMarketState />
          <MacroInsight />

          {/* 2. Signature Feature: Causal Timeline */}
          <CausalTimeline />

          {/* 3. News Reasoning Feed (Curated Intelligence) */}
          <NewsReasoningEngine />

          {/* 4. Rare & Powerful: Market Misread Alerts */}
          <MarketMisreadAlert />

          {/* 5. Macro → Market Translation */}
          <div className="space-y-28 mt-28">
             <MacroImpactMatrix />
             <NarrativeDynamics />
             <EconomicCalendar />
          </div>

          {/* Footer Integrity Seal */}
          <div className="mt-40 pt-12 border-t border-white/5 text-center flex flex-col items-center opacity-40">
             <div className="flex items-center gap-2 mb-4">
                <Command className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest italic">Causal Integrity Verified by NOEMA Intelligence Layer</span>
             </div>
             <p className="text-xs text-text-secondary max-w-2xl leading-relaxed">
               All news events are filtered for structural relevance. We prioritize explainable causality over speculative noise. 
             </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
