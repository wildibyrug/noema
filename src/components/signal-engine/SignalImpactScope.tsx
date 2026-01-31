"use client"

import { motion } from 'framer-motion'
import { Layers, Box, Users, ArrowUpRight } from 'lucide-react'

export function SignalImpactScope() {
  const assets = [
    { name: 'Ethereum', symbol: 'ETH', impact: 'Direct' },
    { name: 'Arbitrum', symbol: 'ARB', impact: 'Direct' },
    { name: 'Optimism', symbol: 'OP', impact: 'Indirect' }
  ]

  const entities = [
    { name: 'Cluster #142', roles: ['Aggressive Seller'] },
    { name: 'Jump Trading', roles: ['Liquidity Provider'] }
  ]

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <Layers className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Impact Scope</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Affected Assets */}
        <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 text-left group">
           <div className="flex items-center gap-3 mb-8">
              <Box className="w-5 h-5 text-accent" />
              <h4 className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Primary Assets</h4>
           </div>
           
           <div className="space-y-4">
              {assets.map((asset, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/2 rounded-2xl border border-white/5 hover:bg-white/5 transition-all cursor-pointer">
                   <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{asset.name}</span>
                      <span className="text-[10px] font-mono text-text-tertiary">{asset.symbol}</span>
                   </div>
                   <div className="text-[10px] font-bold text-accent uppercase tracking-widest">
                      {asset.impact}
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Involved Entities */}
        <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 text-left group">
           <div className="flex items-center gap-3 mb-8">
              <Users className="w-5 h-5 text-indigo-400" />
              <h4 className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Involved Entities</h4>
           </div>
           
           <div className="space-y-4">
              {entities.map((entity, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/2 rounded-2xl border border-white/5 hover:bg-white/5 transition-all cursor-pointer">
                   <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{entity.name}</span>
                      <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mt-1 opacity-60">
                         {entity.roles.join(', ')}
                      </span>
                   </div>
                   <ArrowUpRight className="w-4 h-4 text-text-tertiary" />
                </div>
              ))}
           </div>
        </div>

        {/* Spillover Potential */}
        <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 text-left group relative overflow-hidden">
           <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-text-tertiary uppercase tracking-widest w-fit mb-8">
              Spillover Potential
           </div>
           
           <h4 className="text-lg font-bold text-white mb-4">L2 Yield Primaries</h4>
           <p className="text-sm text-text-secondary leading-relaxed mb-6">
             Due to high behavioral correlation, we anticipate secondary rotational pressure on liquid staking derivatives within 24-48h.
           </p>

           <div className="mt-auto flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Sectors: DeFi, LSDs</span>
           </div>

           {/* Subtle Glow */}
           <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent/5 blur-3xl rounded-full" />
        </div>
      </div>
    </section>
  )
}
