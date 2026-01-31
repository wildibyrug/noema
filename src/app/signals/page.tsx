"use client"

import { Navbar } from '@/components/home/Navbar'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { SignalHero } from '@/components/signal-engine/SignalHero'
import { SignalExplainability } from '@/components/signal-engine/SignalExplainability'
import { SignalImpactScope } from '@/components/signal-engine/SignalImpactScope'
import { SignalRiskInterpretation } from '@/components/signal-engine/SignalRiskInterpretation'
import { SignalSettingsPanel } from '@/components/signal-engine/SignalSettingsPanel'
import { AlertDigest } from '@/components/signal-engine/AlertDigest'
import { motion } from 'framer-motion'
import { Radar, Command } from 'lucide-react'

export default function SignalEnginePage() {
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
          {/* Top Breadcrumb */}
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] text-text-tertiary">
               <span className="hover:text-white transition-colors cursor-pointer">Intelligence</span>
               <span className="opacity-30">/</span>
               <span className="text-white">Signal Engine</span>
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2 bg-accent/5 border border-accent/10 rounded-full text-[10px] font-bold text-accent uppercase tracking-widest">
               <Radar className="w-3.5 h-3.5 animate-pulse" /> Signal Active
            </div>
          </div>

          {/* Section A: Signal Detail View (Primary) */}
          <SignalHero />
          
          <div className="space-y-28 mt-28">
             <SignalExplainability />
             <SignalImpactScope />
             <SignalRiskInterpretation />

             {/* Section B: Personalization */}
             <SignalSettingsPanel />

             {/* Section C: Digest Area */}
             <AlertDigest />
          </div>

          {/* Ethical & Trust Layer Footer */}
          <div className="mt-32 pt-12 border-t border-white/5 text-center flex flex-col items-center opacity-40">
             <div className="flex items-center gap-2 mb-4">
                <Command className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest italic">Signal Accuracy Audited by Clustered Behavior Model</span>
             </div>
             <p className="text-xs text-text-secondary max-w-2xl leading-relaxed">
               NOEMA signals are non-prescriptive. They represent structural behavior changes detected on-chain. Model confidence is an internal metric and does not represent financial advice.
             </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
