"use client"

import { motion } from 'framer-motion'
import { ArrowRight, Fingerprint, ShieldCheck } from 'lucide-react'
import { useState, useEffect } from 'react'
import { intelligenceService } from '@/lib/intelligence/service'
import { IntelligenceSignal } from '@/lib/intelligence/types'
import { useLatestSignals } from '@/hooks/useIntelligence'

export function StructuralHeroInsight() {
  const { data: signals, isLoading } = useLatestSignals();
  const [heroSignal, setHeroSignal] = useState<IntelligenceSignal | null>(null)

  useEffect(() => {
    if (signals && signals.length > 0) {
      // Pick the first critical/high signal as hero
      const hero = signals.find(s => s.severity === 'CRITICAL' || s.severity === 'HIGH') || signals[0]
      setHeroSignal(hero)
    }
  }, [signals])

  if (isLoading || !heroSignal) {
    return (
      <div className="mb-20 animate-pulse">
         <div className="w-48 h-4 bg-white/[0.05] rounded mb-8" />
         <div className="w-full h-80 bg-white/[0.02] rounded-[3rem] border border-white/[0.05]" />
      </div>
    )
  }

  return (
    <div className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <div className="p-2 bg-accent/10 border border-accent/20 rounded-lg">
            <Fingerprint className="w-4 h-4 text-accent" strokeWidth={1.5} />
         </div>
         <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.4em]">Structural Intelligence Prime</h2>
         <div className="px-4 py-1.5 bg-accent/5 border border-accent/10 rounded-full text-[8px] font-bold text-accent uppercase tracking-widest ml-4 backdrop-blur-md">
            Transmission: Synchronized
         </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card p-12 lg:p-16 rounded-[4rem] border border-white/[0.08] bg-black/40 relative overflow-hidden group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
      >
        {/* Generated Image Background Component */}
        <div className="absolute inset-0 -z-10 opacity-30 group-hover:opacity-40 transition-opacity duration-1000">
          <img 
            src="/cover.png" 
            alt="Intelligence Background" 
            className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-transparent" />
        </div>

        <div className="flex flex-col lg:flex-row gap-20 items-start lg:items-center relative">
          <div className="flex-1 text-left min-w-0">
            <h3 className="text-5xl lg:text-7xl font-display font-bold text-white mb-10 leading-[1] tracking-tighter group-hover:text-accent transition-colors duration-700">
               {heroSignal.title}
            </h3>
            
            <p className="text-2xl text-text-secondary leading-snug mb-16 max-w-4xl font-medium tracking-tight opacity-80 group-hover:opacity-100 transition-opacity duration-700 italic border-l-4 border-accent/30 pl-10">
               &ldquo;{heroSignal.summary}&rdquo;
            </p>

            <div className="flex flex-wrap items-center gap-12">
               <button className="px-14 py-6 bg-accent text-white hover:bg-white hover:text-background font-bold rounded-2xl shadow-premium transition-all flex items-center gap-5 group/btn text-xs uppercase tracking-[0.2em]">
                  Enter Analysis Cortex <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform shadow-xl" strokeWidth={3} />
               </button>
               
               <div className="flex items-center gap-10 h-24 px-12 bg-white/[0.03] rounded-[2rem] border border-white/[0.08] group-hover:border-accent/40 backdrop-blur-xl transition-all duration-700">
                  <div className="flex flex-col items-start pr-12 border-r border-white/10">
                     <span className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-widest mb-2 opacity-60">Engine Confidence</span>
                     <span className="text-2xl font-display font-bold text-white tabular-nums tracking-tighter">{heroSignal.confidence.toFixed(2)}%</span>
                  </div>
                  <div className="flex items-center gap-8">
                     <div className="flex -space-x-5">
                        {[1,2,3].map(i => (
                           <div key={i} className="w-12 h-12 rounded-2xl bg-surface-highlight border-2 border-background flex items-center justify-center relative overflow-hidden shadow-2xl group/sub">
                              <div className="absolute inset-0 bg-accent/20 group-hover/sub:bg-accent/40 transition-colors" />
                              <ShieldCheck className="w-5 h-5 text-white" strokeWidth={1.5} />
                           </div>
                        ))}
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-text-tertiary tracking-[0.2em] leading-none mb-1.5 opacity-50">Validation</span>
                        <span className="text-[11px] uppercase font-bold text-accent tracking-[0.3em] leading-none">Institutional Class</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          <div className="hidden xl:block w-96 h-64 bg-black/40 rounded-[3rem] border border-white/[0.1] relative overflow-hidden group-hover:border-accent/40 transition-all duration-700 shadow-3xl">
             <img 
               src="/core.png" 
               alt="Core Visual" 
               className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
             <div className="absolute bottom-12 left-12 right-12">
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: `${heroSignal.confidence}%` }}
                     viewport={{ once: true }}
                     transition={{ duration: 2.5, ease: "circOut" }}
                     className="h-full bg-accent shadow-[0_0_25px_rgba(59,130,246,0.8)]" 
                   />
                </div>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
