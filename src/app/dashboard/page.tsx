"use client"

import { Navbar } from '@/components/home/Navbar'
import { PersonalIntelligenceBrief } from '@/components/dashboard/PersonalIntelligenceBrief'
import { PrioritySignals } from '@/components/dashboard/PrioritySignals'
import { WatchlistManager } from '@/components/dashboard/WatchlistManager'
import { RiskExposure } from '@/components/dashboard/RiskExposure'
import { RelevantContext } from '@/components/dashboard/RelevantContext'
import { InsightHistory } from '@/components/dashboard/InsightHistory'
import { motion } from 'framer-motion'
import { Settings, Command } from 'lucide-react'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background text-text-primary selection:bg-accent/20 selection:text-white pb-32 relative overflow-x-hidden pt-14">

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />

        <motion.div 
          className="px-6 lg:px-10 max-w-7xl mx-auto w-full flex-1 pt-12 lg:pt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
            <div className="text-left">
              <div className="mb-6 flex items-center gap-2 label-sm">
                 <span className="text-text-tertiary">Cognitive Layer</span>
                 <span className="text-white/20">/</span>
                 <span className="text-white">Workspace Dashboard</span>
              </div>
              <h1 className="heading-xl text-white">
                Intelligence <span className="text-text-secondary">Summary.</span>
              </h1>
              <p className="text-lg text-text-secondary mt-4 max-w-xl font-medium tracking-tight">
                Causal awareness and priority signals calibrated to your institutional watchlist.
              </p>
            </div>
            
            <button className="flex items-center gap-2 px-6 py-2.5 bg-white/[0.03] border border-white/[0.05] rounded-xl text-[10px] font-bold text-white tracking-widest uppercase hover:bg-accent hover:border-accent hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-300 group interactive-item">
               <Settings className="w-3.5 h-3.5 text-text-secondary group-hover:text-white group-hover:rotate-90 transition-transform duration-500" /> 
               <span>View Logic Preferences</span>
            </button>
          </div>

          {/* Section 1: Above the Fold orientation */}
          <PersonalIntelligenceBrief />
          <PrioritySignals />
          
          {/* Section 2: Personal Assets & Entities */}
          <div className="mt-28">
             <div className="flex items-center gap-3 mb-10">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.25em] text-left">Awareness Targets</h2>
                <div className="flex-1 h-[1px] bg-white/[0.05]" />
             </div>
             <WatchlistManager />
          </div>

          {/* Section 3: Mitigation & Context */}
          <div className="space-y-32 mt-32">
             <RiskExposure />
             <RelevantContext />
             <InsightHistory />
          </div>

          {/* Institutional Integrity Stamp */}
          <div className="mt-40 pt-16 border-t border-white/[0.05] flex flex-col items-center">
             <div className="flex items-center gap-2 mb-6">
                <Command className="w-4 h-4 text-white/40" />
                <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.3em] font-mono">Institutional Evidence Layer</span>
             </div>
             <p className="text-sm text-text-secondary max-w-xl leading-relaxed text-center italic opacity-60">
                "NOEMA provides non-biased structural awareness. Every insight is derived from verified on-chain behavioral fingerprints and causal logic."
             </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
