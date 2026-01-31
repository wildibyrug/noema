"use client"

import { motion } from 'framer-motion'
import { Globe, Wind, ShieldAlert, Activity, TrendingUp, TrendingDown } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function MacroPulse() {
  const stats = [
    { label: "Global Risk Mood", value: "NEUTRAL", sub: "Institutional caution mounting", color: "text-orange-400", bg: "bg-orange-500/5" },
    { label: "Liquidity Pulse", value: "TIGHTENING", sub: "M2 contraction in major zones", color: "text-error", bg: "bg-error/5" },
    { label: "Policy Outlook", value: "CALM", sub: "No immediate structural threat", color: "text-accent", bg: "bg-accent/5" }
  ]

  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-8">
         <Globe className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Macro Currents</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group hover:bg-white/2 transition-colors",
              stat.bg
            )}
          >
            <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.2em] mb-4 block text-left">{stat.label}</span>
            <div className={cn("text-3xl font-bold tracking-tighter mb-2 text-left", stat.color)}>
              {stat.value}
            </div>
            <p className="text-xs text-text-secondary font-medium text-left italic border-l border-white/10 pl-4">
               "{stat.sub}"
            </p>
            
            {/* Subtle indicator of movement */}
            <div className="absolute top-10 right-10 opacity-10">
               {stat.value === 'TIGHTENING' ? <TrendingDown className="w-12 h-12" /> : <TrendingUp className="w-12 h-12" />}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-10 p-10 glass-card rounded-[3rem] border border-accent/20 bg-accent/5 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 blur-[100px] -z-10" />
        
        <div className="flex flex-col lg:flex-row items-center gap-10 relative z-10">
           <div className="p-4 bg-accent/20 rounded-[2rem] border border-accent/20">
              <Activity className="w-8 h-8 text-accent animate-pulse" />
           </div>
           <div className="flex-1 text-left">
              <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-4">Strategic Market Regime Summary</span>
              <p className="text-xl font-medium text-white leading-relaxed max-w-4xl tracking-tight">
                &ldquo;Macro sentiment remains sensitive to incoming growth data. While on-chain stability is high, global liquidity tightening creates a <span className="text-accent underline decoration-accent/30 underline-offset-4">defensive ceiling</span> for high-beta sector rotations.&rdquo;
              </p>
           </div>
        </div>
      </motion.div>
    </section>
  )
}
