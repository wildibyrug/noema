"use client"

import { Navbar } from '@/components/home/Navbar'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { EntityHeader } from '@/components/entity/EntityHeader'
import { EntityIntelligenceSummary } from '@/components/entity/EntityIntelligenceSummary'
import { CapitalFlowBehavior } from '@/components/entity/CapitalFlowBehavior'
import { AssetInteractionMap } from '@/components/entity/AssetInteractionMap'
import { CoordinationSignals } from '@/components/entity/CoordinationSignals'
import { StrategyInference } from '@/components/entity/StrategyInference'
import { ImpactRiskAnalysis } from '@/components/entity/ImpactRiskAnalysis'
import { BehavioralTimeline } from '@/components/entity/BehavioralTimeline'
import { EntityAssetInfluence } from '@/components/entity/EntityAssetInfluence'
import { motion } from 'framer-motion'
import { AdvancedBehaviorChart } from '@/components/shared/AdvancedBehaviorChart'
import { useParams } from 'next/navigation'
import { Fingerprint } from 'lucide-react'

export default function EntityPage() {
  const params = useParams()
  const address = (params.address as string) || "0x7a...492b"

  return (
    <main className="min-h-screen bg-background text-text-primary selection:bg-accent/20 selection:text-white pb-40 relative overflow-x-hidden">
      <AnimatedBackground />

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />

        <motion.div 
          className="pt-28 px-8 max-w-7xl mx-auto w-full flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Top Breadcrumb */}
          <div className="mb-14 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/[0.05] pb-8">
            <div className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-[0.3em] text-text-tertiary">
               <span className="hover:text-white transition-colors cursor-pointer">Intelligence</span>
               <span className="opacity-20">/</span>
               <span className="hover:text-white transition-colors cursor-pointer">Entities</span>
               <span className="opacity-20">/</span>
               <span className="text-white font-mono">{address}</span>
            </div>
            
            <div className="flex items-center gap-3 px-5 py-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-[10px] font-bold text-indigo-400 uppercase tracking-widest shadow-lg shadow-indigo-500/5">
               <Fingerprint className="w-4 h-4" /> Behavioral Dossier Verified
            </div>
          </div>

          <div className="space-y-32">
            {/* 1. Entity Identity Layer */}
            <EntityHeader id={address} />

            {/* 2. Primary Intelligence Summary & Behavior */}
            <div className="space-y-24">
              <EntityIntelligenceSummary id={address} />
              
              <div className="grid grid-cols-1 gap-24">
                <CapitalFlowBehavior id={address} />

                <AssetInteractionMap />
                <CoordinationSignals id={address} />
              </div>
            </div>

            {/* 3. Intent & Risk Analysis */}
            <div className="space-y-24">
              <StrategyInference id={address} />
              <ImpactRiskAnalysis />
            </div>

            {/* 4. Contextual History & Relationship */}
            <div className="space-y-24">
              <BehavioralTimeline />
              <EntityAssetInfluence />
            </div>
          </div>

          {/* Institutional Integrity Seal */}
          <div className="mt-32 pt-12 border-t border-white/5 text-center flex flex-col items-center opacity-40">
             <div className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-4">
                Non-Doxxed Behavioral Profile
             </div>
             <p className="text-sm text-text-secondary max-w-xl leading-relaxed text-center italic">
                "This profile is derived solely from on-chain behavior patterns and interaction signatures. No personal identifying information is used or inferred."
             </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
