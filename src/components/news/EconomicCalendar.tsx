"use client"

import { motion } from 'framer-motion'
import { Calendar, Clock, Zap, Target, Bell } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function EconomicCalendar() {
  const events = [
    {
      date: "Feb 02",
      time: "14:30 EST",
      event: "US Employment Situation (NFP)",
      impact: "HIGH",
      relevance: "Impacts Yield Environment & High-Beta Appetite",
      consensus: "180k",
      previous: "216k",
      type: "MACRO"
    },
    {
      date: "Feb 04",
      time: "09:00 EST",
      event: "L2 Revenue Scaling Proposal Vote",
      impact: "MEDIUM",
      relevance: "Structural Logic Shift for Ethereum Ecosystem",
      consensus: "--",
      previous: "--",
      type: "PROTOCOL"
    },
    {
      date: "Feb 08",
      time: "10:00 EST",
      event: "Consumer Price Index (CPI)",
      impact: "CRITICAL",
      relevance: "Primary Structural Driver for Global Liquidity",
      consensus: "3.2%",
      previous: "3.4%",
      type: "MACRO"
    }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-text-tertiary" />
            <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Strategic Catalyst Calendar</h2>
         </div>
         <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest italic opacity-60">Future Structural Triggers</span>
      </div>

      <div className="glass-card p-4 md:p-10 rounded-[3rem] border border-white/5 bg-white/1">
         <div className="space-y-6">
            {events.map((event, i) => (
              <div key={i} className="flex flex-col lg:flex-row lg:items-center justify-between p-8 bg-white/2 rounded-[2.5rem] border border-white/5 group hover:border-white/20 transition-all">
                 <div className="flex items-center gap-8 mb-6 lg:mb-0">
                    <div className="flex flex-col items-center justify-center p-4 bg-white/5 rounded-2xl min-w-[80px] border border-white/5">
                       <span className="text-[10px] font-bold text-text-tertiary uppercase mb-1">{event.date}</span>
                       <span className="text-lg font-bold text-white tracking-tighter">{event.time.split(' ')[0]}</span>
                    </div>
                    
                    <div className="text-left">
                       <div className="flex items-center gap-3 mb-2">
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest border",
                            event.impact === 'CRITICAL' ? "bg-error/10 border-error/20 text-error" :
                            event.impact === 'HIGH' ? "bg-orange-500/10 border-orange-500/20 text-orange-400" :
                            "bg-accent/10 border-accent/20 text-accent"
                          )}>
                             {event.impact} IMPACT
                          </span>
                          <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest opacity-30">/</span>
                          <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">{event.type}</span>
                       </div>
                       <h4 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{event.event}</h4>
                       <p className="text-xs text-text-secondary italic">"{event.relevance}"</p>
                    </div>
                 </div>

                 <div className="flex items-center gap-12 lg:border-l lg:border-white/5 lg:pl-12">
                    <div className="flex flex-col items-end">
                       <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest mb-1">Consensus</span>
                       <span className="text-sm font-bold text-white">{event.consensus}</span>
                    </div>
                    <div className="flex flex-col items-end">
                       <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest mb-1">Previous</span>
                       <span className="text-sm font-bold text-text-tertiary">{event.previous}</span>
                    </div>
                    <button className="p-3 bg-white/5 rounded-xl border border-white/5 text-text-secondary hover:text-white transition-all hover:bg-white/10 group-hover:border-white/20">
                       <Bell className="w-4 h-4" />
                    </button>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </section>
  )
}
