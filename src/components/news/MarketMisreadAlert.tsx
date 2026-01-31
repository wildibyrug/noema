"use client"

import { motion } from 'framer-motion'
import { ShieldAlert, Fingerprint, Zap, ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function MarketMisreadAlert() {
  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <ShieldAlert className="w-5 h-5 text-orange-500" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Market Misread Alerts</h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-10 rounded-[3rem] border border-orange-500/20 bg-orange-500/5 relative overflow-hidden group"
      >
        <div className="absolute top-[-50%] right-[-10%] w-[50%] h-[200%] bg-orange-500/10 blur-[100px] -z-10 -rotate-12" />
        
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center relative z-10">
           <div className="flex-1 text-left">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                 <div className="px-4 py-1.5 bg-orange-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                    Rare Alert: Divergence Detected
                 </div>
                 <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest">Structural Mispricing Potential</span>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-6 tracking-tight leading-tight max-w-4xl">
                Market may be mispricing current 'Regulation Draft' News. 
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest block">The Misread</span>
                    <p className="text-sm text-text-secondary leading-relaxed">
                       Social sentiment and spot markets are pricing this as a localized L2 headwind (Bearish).
                    </p>
                 </div>
                 <div className="space-y-4">
                    <span className="text-[8px] font-bold text-orange-400 uppercase tracking-widest block flex items-center gap-1">
                       <Zap className="w-3 h-3" /> NOEMA Behavioral Truth
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed italic">
                       "On-chain behavior shows Cluster #142 (Trust Score >95) increasing exposure by 12% via private dark-pools. Key actors are treating this as an accumulative event, not an exit."
                    </p>
                 </div>
              </div>
           </div>

           <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border-4 border-white/5 flex items-center justify-center relative">
                 <div className="absolute inset-0 border-t-4 border-orange-500 rounded-full animate-spin duration-[3000ms]" />
                 <Fingerprint className="w-8 h-8 text-orange-400" />
              </div>
              <button className="mt-8 flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest hover:text-orange-400 transition-colors bg-white/5 px-6 py-3 rounded-2xl border border-white/10 group-hover:border-orange-500/20">
                 View Proof <ArrowRight className="w-3.5 h-3.5" />
              </button>
           </div>
        </div>
      </motion.div>
    </section>
  )
}
