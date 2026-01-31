"use client"

import { motion } from 'framer-motion'
import { CheckCircle2, AlertTriangle, Info, Clock, ArrowRight } from 'lucide-react'

export function AlertDigest() {
  const alerts = [
    { 
      type: 'CRITICAL', 
      title: "L2 Liquidity Snapshot Deviation", 
      time: "2h ago", 
      summary: "Massive liquidity thinning detected on Arbitrum gateways.",
      color: 'text-error'
    },
    { 
      type: 'HIGH', 
      title: "Smart Money Rotation Cycle #12", 
      time: "5h ago", 
      summary: "Institutional entity cluster #89 moving to neutral stance.",
      color: 'text-orange-400'
    },
    { 
      type: 'INFO', 
      title: "Narrative Alignment Confirmation", 
      time: "Yesterday", 
      summary: "Asset-behavior correlation with 'AI Compute' hitting 0.95.",
      color: 'text-accent'
    }
  ]

  return (
    <section>
      <div className="flex items-center gap-3 mb-8">
         <Clock className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Intelligence Digest</h2>
      </div>

      <div className="glass-card p-4 md:p-8 rounded-[3rem] border border-white/5 bg-white/1">
         <div className="space-y-4">
            {alerts.map((alert, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white/2 rounded-[2rem] border border-white/5 group hover:border-white/20 transition-all cursor-pointer">
                 <div className="flex items-center gap-6 mb-4 md:mb-0">
                    <div className={`p-3 bg-white/5 rounded-2xl ${alert.color}`}>
                       {alert.type === 'CRITICAL' ? <AlertTriangle className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                    </div>
                    <div className="text-left">
                       <div className="flex items-center gap-3 mb-1">
                          <span className={`text-[10px] font-bold uppercase tracking-widest ${alert.color}`}>{alert.type}</span>
                          <span className="text-[10px] font-mono text-text-tertiary uppercase">{alert.time}</span>
                       </div>
                       <h4 className="text-base font-bold text-white group-hover:text-accent transition-colors">{alert.title}</h4>
                       <p className="text-sm text-text-secondary mt-1 hidden md:block">{alert.summary}</p>
                    </div>
                 </div>
                 <ArrowRight className="w-5 h-5 text-text-tertiary group-hover:text-white transition-all transform group-hover:translate-x-1" />
              </div>
            ))}
         </div>
         
         <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <button className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.2em] hover:text-white transition-colors">
               Load Historical Signal Archive
            </button>
         </div>
      </div>
    </section>
  )
}
