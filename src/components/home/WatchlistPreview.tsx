"use client"

import { motion } from 'framer-motion'
import { ArrowRight, Star, ShieldCheck, Activity } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function WatchlistPreview() {
  const items = [
    { name: "Ethereum", symbol: "ETH", status: "STABLE", trust: 92 },
    { name: "Jump Trading", symbol: "ENTITY", status: "CHANGING", trust: 88, isEntity: true },
    { name: "Chainlink", symbol: "LINK", status: "CHANGING", trust: 94 },
    { name: "Wintermute", symbol: "ENTITY", status: "STABLE", trust: 85, isEntity: true }
  ]

  return (
    <section className="mb-24">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Star className="w-3.5 h-3.5 text-accent" />
          <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.25em] text-left">Watchlist Snapshot</h2>
          <div className="flex-1 h-[1px] bg-white/[0.05] hidden md:block" />
        </div>
        <Link href="/dashboard" className="text-[10px] font-bold text-text-tertiary hover:text-white transition-all uppercase tracking-[0.2em] flex items-center gap-2 group whitespace-nowrap">
           Enter Research Workspace <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.6 }}
            className="glass-card p-6 rounded-[2rem] border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition-all cursor-pointer group"
          >
            <Link href={item.isEntity ? `/entity/JumpTrading` : `/asset/${item.symbol}`} className="block h-full">
              <div className="flex items-center justify-between mb-6">
                 <div className={cn(
                   "p-2.5 rounded-xl border transition-colors",
                   item.isEntity ? "bg-indigo-500/5 border-indigo-500/20 text-indigo-400" : "bg-accent/5 border-accent/20 text-accent"
                 )}>
                    {item.isEntity ? <ShieldCheck className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                 </div>
                 <div className={cn(
                   "px-2.5 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                   item.status === 'STABLE' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' : 'bg-orange-500/5 border-orange-500/20 text-orange-400'
                 )}>
                    {item.status}
                 </div>
              </div>
              
              <div className="text-left">
                 <h4 className="text-base font-display font-bold text-white mb-2 tracking-tight group-hover:text-accent transition-colors">{item.name}</h4>
                 <div className="flex items-center justify-between">
                    <span className="mono-xs opacity-50 uppercase">{item.symbol}</span>
                    <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold">
                       <span className="text-text-tertiary">TRUST:</span>
                       <span className="text-accent">{item.trust}%</span>
                    </div>
                 </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
