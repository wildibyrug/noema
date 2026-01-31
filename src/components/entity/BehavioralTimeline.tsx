"use client"

import { motion } from 'framer-motion'
import { History, Share2, Compass, Activity, Package } from 'lucide-react'

export function BehavioralTimeline() {
  const events = [
    {
      time: "2h ago",
      title: "Concentrated Exit Sequence",
      desc: "Initiated systematic liquidation of ARB and OP holdings. Pattern matches rotational behavior detected 4 months ago.",
      icon: Activity,
      color: "text-error"
    },
    {
      time: "12h ago",
      title: "New Narrative Exposure",
      desc: "Entity established its first position in the 'Decentralized Compute' segment (TAO).",
      icon: Package,
      color: "text-accent"
    },
    {
      time: "Yesterday",
      title: "Multi-Chain Relay Rotation",
      desc: "Bridged $150M from Ethereum Mainnet to Solana using institutional gateways.",
      icon: Compass,
      color: "text-white"
    },
    {
      time: "3 days ago",
      title: "Dormant Wallet Sync",
      desc: "Entity synchronized movements across 12 wallets that were dormant for 120+ days.",
      icon: History,
      color: "text-indigo-400"
    }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <History className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Behavioral Timeline</h2>
      </div>

      <div className="relative">
         {/* Vertical Line */}
         <div className="absolute left-[19px] top-0 bottom-0 w-[1px] bg-white/5" />
         
         <div className="space-y-12">
            {events.map((event, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-8 group"
              >
                 <div className="relative z-10">
                    <div className={cn(
                      "w-10 h-10 rounded-xl bg-background border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors",
                      event.color
                    )}>
                       <event.icon className="w-5 h-5" />
                    </div>
                 </div>
                 
                 <div className="flex-1 text-left pt-1">
                    <div className="flex items-center gap-3 mb-1">
                       <span className="text-[10px] font-mono text-text-tertiary uppercase">{event.time}</span>
                       <div className="h-[1px] flex-1 bg-white/5" />
                    </div>
                    <h4 className="text-base font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{event.title}</h4>
                    <p className="text-sm text-text-secondary leading-relaxed max-w-3xl">
                       {event.desc}
                    </p>
                 </div>
              </motion.div>
            ))}
         </div>
      </div>
    </section>
  )
}

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
