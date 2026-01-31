"use client"

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/home/Navbar'
import { MarketPulse } from '@/components/home/MarketPulse'
import { FirstTimeState, LoadingState } from '@/components/home/StateViews'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { StructuralHeroInsight } from '@/components/home/StructuralHeroInsight'
import { Sidebar } from '@/components/shared/Sidebar'
import { RiskSnapshot } from '@/components/home/RiskSnapshot'
import { MarketContextStrip } from '@/components/home/MarketContextStrip'
import { WatchlistPreview } from '@/components/home/WatchlistPreview'
import { Hero3D } from '@/components/home/Hero3D'
import { SignalFeed } from '@/components/signals/SignalFeed'
import { MarketShiftAlert } from '@/components/signals/MarketShiftAlert'
import { InsightsFeed } from '@/components/home/InsightsFeed'
import { CapitalFlow } from '@/components/home/CapitalFlow'
import { EntitiesWatch } from '@/components/home/EntitiesWatch'
import { NewsStrip } from '@/components/home/NewsStrip'
import { Command } from 'lucide-react'
import { twMerge } from 'tailwind-merge'
import { clsx } from 'clsx'

type ViewState = 'FIRST_TIME' | 'LOADING' | 'NORMAL' | 'ALERT';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export default function Home() {
  const [viewState, setViewState] = useState<ViewState>('FIRST_TIME')

  return (
    <main className="min-h-screen bg-background text-text-primary selection:bg-accent/20 selection:text-white pb-32 relative overflow-x-hidden pt-14">
      <AnimatedBackground />
      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />

        <div className="flex-1 flex flex-col">
          {viewState === 'FIRST_TIME' && (
            <div className="flex-1">
              <Hero3D onExplore={() => setViewState('LOADING')} />
              <div className="pb-32">
                 <FirstTimeState onExplore={() => setViewState('LOADING')} />
              </div>
            </div>
          )}

          {viewState === 'LOADING' && (
            <div className="pt-32">
               <LoadingState />
               <DummyLoader onFinish={() => setViewState('NORMAL')} />
            </div>
          )}

          {(viewState === 'NORMAL' || viewState === 'ALERT') && (
            <div className="flex">
              <Sidebar onNavigate={(id) => {
                 const el = document.getElementById(id);
                 if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }} />
              
              <div className="animate-fade-in px-6 lg:px-10 max-w-7xl mx-auto w-full pt-12 lg:pt-20 pl-24">
                {/* 1. Market State Banner */}
                <div id="summary" className="scroll-mt-24">
                  <MarketPulse mode={viewState} />
                  <StructuralHeroInsight />
                </div>
                
                {/* 3. Strategic Analysis Layer */}
                <div id="context" className="scroll-mt-24">
                   <InsightsFeed />
                </div>

                {/* 4. Real-time Telemetry (Active Signals) */}
                <div id="signals" className="mb-24 scroll-mt-24">
                  <div className="flex items-center gap-3 mb-10">
                     <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                     <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.25em] text-left">Active Telemetry Signals</h2>
                     <div className="flex-1 h-[1px] bg-white/[0.05]" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <SignalFeed isCompact /> 
                  </div>
                </div>

                {/* 5. Defensive Awareness & Risks */}
                <div id="risks" className="scroll-mt-24">
                   <RiskSnapshot />
                </div>

                {/* 6. Structural Capital Intent */}
                <div id="flows" className="scroll-mt-24">
                   <CapitalFlow />
                </div>

                {/* 7. High-Priority behavioral Clusters */}
                <div id="entities" className="scroll-mt-24">
                   <EntitiesWatch />
                </div>

                {/* 8. Intelligence Context & Preview */}
                <MarketContextStrip />
                <WatchlistPreview />
                
                {/* 9. Global Narrative Strip */}
                <NewsStrip />
                
                {viewState === 'ALERT' && <MarketShiftAlert />}

                {/* Institutional Calibration Stamp */}
                <div className="mt-40 pt-16 border-t border-white/[0.05] flex flex-col items-center">
                   <div className="flex items-center gap-2 mb-6">
                      <Command className="w-4 h-4 text-white/40" />
                      <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.3em] font-mono">Institutional Evidence Layer</span>
                   </div>
                   <p className="text-sm text-text-secondary max-w-xl leading-relaxed text-center italic opacity-60">
                      "NOEMA provides non-biased structural awareness. Every insight is derived from verified on-chain behavioral fingerprints and causal logic."
                   </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Debug Controls - more subtle */}
      <div className="fixed bottom-4 right-4 z-50 p-2 bg-background/40 backdrop-blur-xl border border-white/[0.05] rounded-xl shadow-2xl flex flex-col gap-2 text-[9px] opacity-20 hover:opacity-100 transition-opacity">
        <div className="font-bold text-text-tertiary uppercase tracking-widest px-2 mb-1 border-b border-white/[0.05] pb-1">Env Controller</div>
        <div className="grid grid-cols-2 gap-1">
          <button onClick={() => setViewState('FIRST_TIME')} className={cn("px-2 py-1 rounded-md transition-colors", viewState === 'FIRST_TIME' ? 'bg-accent/20 text-accent font-bold' : 'hover:bg-white/5')}>Landing</button>
          <button onClick={() => setViewState('LOADING')} className={cn("px-2 py-1 rounded-md transition-colors", viewState === 'LOADING' ? 'bg-accent/20 text-accent font-bold' : 'hover:bg-white/5')}>Process</button>
          <button onClick={() => setViewState('NORMAL')} className={cn("px-2 py-1 rounded-md transition-colors", viewState === 'NORMAL' ? 'bg-accent/20 text-accent font-bold' : 'hover:bg-white/5')}>Normal</button>
          <button onClick={() => setViewState('ALERT')} className={cn("px-2 py-1 rounded-md transition-colors", viewState === 'ALERT' ? 'bg-orange-500/20 text-orange-500 font-bold' : 'hover:bg-white/5')}>Alert</button>
        </div>
      </div>
    </main>
  )
}

function DummyLoader({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000)
    return () => clearTimeout(timer)
  }, [onFinish])
  return null
}
