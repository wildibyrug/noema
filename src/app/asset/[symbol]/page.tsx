"use client"

import { Navbar } from '@/components/home/Navbar'
import { AssetHeader } from '@/components/asset/AssetHeader'
import { AssetVerdict } from '@/components/asset/AssetVerdict'
import { BehaviorAnalysis } from '@/components/asset/BehaviorAnalysis'
import { RiskSignals } from '@/components/asset/RiskSignals'
import { ScenarioMapping } from '@/components/asset/ScenarioMapping'
import { ComparativePositioning } from '@/components/asset/ComparativePositioning'
import { AssetTimeline } from '@/components/asset/AssetTimeline'
import { AssetActionBar } from '@/components/asset/AssetActionBar'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { motion } from 'framer-motion'
import { Command } from 'lucide-react'
import { AdvancedBehaviorChart } from '@/components/shared/AdvancedBehaviorChart'
import { ProfessionalPriceChart } from '@/components/shared/ProfessionalPriceChart'

export default function AssetPage({ params }: { params: { symbol: string } }) {
  const symbol = params.symbol || 'ETH'

  return (
    <main className="min-h-screen bg-background text-text-primary selection:bg-accent/20 selection:text-white pb-40 relative overflow-x-hidden">
      <AnimatedBackground />

      <div className="relative z-10 min-h-screen flex flex-col uppercase-none">
        <Navbar />

        <motion.div 
          className="pt-28 px-8 max-w-6xl mx-auto w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* 1. Asset Dossier Header */}
          <AssetHeader symbol={symbol} />

          {/* 1.5. Live Market Feed */}
          <div className="mb-12">
            <ProfessionalPriceChart />
          </div>

          {/* 2. Intelligence Summary (The Verdict) */}
          <AssetVerdict symbol={symbol} />

          {/* 3. Behavior Analysis Zone */}
          <div className="space-y-12">
            <BehaviorAnalysis symbol={symbol} />
            <AdvancedBehaviorChart />
          </div>

          {/* 4. Defensive Awareness (Risk) */}
          <RiskSignals symbol={symbol} />

          {/* 5. Sector Context & Positioning */}
          <ComparativePositioning />

          {/* 6. Potential Scenarios */}
          <ScenarioMapping />

          {/* 7. Structural Timeline */}
          <AssetTimeline symbol={symbol} />

          {/* Action Footer Indicator */}
          <div className="mt-32 pt-12 border-t border-white/5 text-center flex flex-col items-center opacity-40">
             <div className="flex items-center gap-2 mb-4">
                <Command className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest italic">Intelligence Verifiable On-Chain</span>
             </div>
          </div>
        </motion.div>

        {/* Fixed Action Bar */}
        <AssetActionBar />
      </div>
    </main>
  )
}
