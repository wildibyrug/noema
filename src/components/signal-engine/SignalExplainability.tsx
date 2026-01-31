"use client"

import { motion } from 'framer-motion'
import { Info, History, Terminal, Fingerprint } from 'lucide-react'

export function SignalExplainability() {
  const triggers = [
    { label: "Coordinated Exit Sequence", value: "3 Entities / 60s Window", status: "CRITICAL" },
    { label: "Liquidity Depth Shift", value: "-14% across L2 pools", status: "ATTENTION" },
    { label: "V4 Adjuster Correlation", value: "Matched historical pattern #12", status: "INFO" }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <Terminal className="w-5 h-5 text-accent" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Why This Signal Triggered</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
           <div className="text-left">
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                NOEMA's behavioral engine detected a synchronous reduction in exposure from three high-trust institutional clusters. This pattern has a <span className="text-white font-bold">88% historical correlation</span> with multi-day distribution phases.
              </p>
              
              <div className="space-y-4">
                 {triggers.map((trigger, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-white/2 rounded-2xl border border-white/5 group hover:border-accent/40 transition-all">
                      <div className="flex flex-col">
                         <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-1">{trigger.label}</span>
                         <span className="text-sm font-bold text-white tracking-tight">{trigger.value}</span>
                      </div>
                      <div className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border ${
                        trigger.status === 'CRITICAL' ? 'bg-error/10 border-error/20 text-error' :
                        trigger.status === 'ATTENTION' ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' :
                        'bg-accent/10 border-accent/20 text-accent'
                      }`}>
                         {trigger.status}
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="glass-card p-10 rounded-[3rem] border border-white/5 bg-white/1 text-left relative overflow-hidden flex flex-col justify-center">
           <div className="flex items-center gap-3 mb-6">
              <History className="w-4 h-4 text-text-tertiary" />
              <h4 className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Historical Reference</h4>
           </div>
           <h3 className="text-xl font-bold text-white mb-4">Matches: Distribution Phase Alpha (Oct 2023)</h3>
           <p className="text-sm text-text-secondary leading-relaxed">
             This specific sequence of entity rotation and liquidity thinning was last observed 48 hours before the October 2023 structural floor sweep.
           </p>
           <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <Fingerprint className="w-4 h-4 text-accent" />
                 <span className="text-[10px] font-bold text-white uppercase tracking-widest">Structural ID: BP-142</span>
              </div>
              <button className="text-[10px] font-bold text-accent uppercase tracking-widest hover:text-white transition-colors">
                 View Historical Proof
              </button>
           </div>
        </div>
      </div>
    </section>
  )
}
