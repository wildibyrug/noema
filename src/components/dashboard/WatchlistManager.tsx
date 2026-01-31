"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { Plus, ShieldCheck, Activity, ChevronRight, Fingerprint, Search } from 'lucide-react'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { intelligenceService } from '@/lib/intelligence/service'
import { Asset, Entity } from '@/lib/intelligence/types'
import { useWatchlist } from '@/hooks/useIntelligence'
import Link from 'next/link'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function WatchlistManager() {
  const [activeTab, setActiveTab] = useState<'ASSETS' | 'ENTITIES'>('ASSETS')
  const { data: watchlistData, isLoading } = useWatchlist();
  const [watchlist, setWatchlist] = useState<{ assets: Asset[], entities: Entity[] }>({ assets: [], entities: [] })

  useEffect(() => {
    if (watchlistData) {
      setWatchlist(watchlistData)
    }
  }, [watchlistData])

  const currentItems = activeTab === 'ASSETS' ? watchlist.assets : watchlist.entities

  return (
    <div className="mb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
        <div className="flex items-center gap-10">
           <div className="flex bg-white/[0.03] p-1.5 rounded-2xl border border-white/[0.05] shadow-inner">
              {['ASSETS', 'ENTITIES'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={cn(
                    "px-8 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all rounded-xl",
                    activeTab === tab ? "bg-white text-background shadow-premium" : "text-text-tertiary hover:text-white"
                  )}
                >
                   {tab}
                </button>
              ))}
           </div>
           
           <div className="hidden lg:flex items-center gap-4 text-text-tertiary">
              <Search className="w-3.5 h-3.5" />
              <input 
                type="text" 
                placeholder="Deep Search..." 
                className="bg-transparent border-none focus:ring-0 text-[10px] font-bold uppercase tracking-widest placeholder:text-text-tertiary/40 w-32"
              />
           </div>
        </div>

        <button className="flex items-center gap-3 px-8 py-3 bg-white/[0.03] border border-white/[0.1] rounded-[1.25rem] text-[10px] font-bold text-white tracking-[0.2em] uppercase hover:bg-accent hover:border-accent transition-all group shadow-xl">
           <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" /> Add Tracking Target
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
         <AnimatePresence mode='wait'>
           {isLoading ? (
             <div className="w-full h-32 flex items-center justify-center opacity-20">
                <Activity className="w-6 h-6 animate-pulse" />
             </div>
           ) : (
             <motion.div 
               key={activeTab}
               initial={{ opacity: 0, x: 10 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -10 }}
               className="space-y-4"
             >
                {currentItems.map((item, i) => (
                  <motion.div 
                    key={(item as any).id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="group relative"
                  >
                     <Link 
                       href={activeTab === 'ASSETS' ? `/asset/${(item as any).symbol}` : `/entity/${(item as any).id}`}
                       className="glass-card p-6 lg:p-8 rounded-[2.5rem] border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.04] flex items-center gap-10 group cursor-pointer transition-all duration-500 block relative z-10"
                     >
                       <div className={cn(
                         "w-16 h-16 rounded-[1.5rem] border flex items-center justify-center shrink-0 transition-all duration-500 shadow-2xl relative overflow-hidden",
                         activeTab === 'ASSETS' ? "bg-accent/[0.03] border-accent/20 text-accent group-hover:bg-accent group-hover:text-white" : "bg-indigo-500/[0.03] border-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white"
                       )}>
                          {activeTab === 'ASSETS' ? <Activity className="w-6 h-6" /> : <Fingerprint className="w-6 h-6" />}
                       </div>
                       
                       <div className="flex-1 text-left min-w-0">
                          <div className="flex items-center gap-4 mb-2">
                             <h4 className="text-2xl font-display font-bold text-white tracking-tight truncate group-hover:text-accent transition-colors duration-500">{item.name}</h4>
                             <span className="text-[11px] font-mono text-text-tertiary font-bold uppercase tracking-[0.2em] opacity-40">
                                {(item as any).symbol || (item as any).type.replace('_', ' ')}
                             </span>
                          </div>
                          <p className="text-sm font-medium text-text-secondary leading-relaxed line-clamp-1 opacity-60 group-hover:opacity-100 transition-all duration-500">
                             {activeTab === 'ASSETS' ? `Monitoring ${item.name} structural health through verified behavioral clustering.` : `Verifying ${item.name} institutional intent through cross-chain telemetry.`}
                          </p>
                       </div>

                       <div className="flex items-center gap-12 pl-12 border-l border-white/[0.05] hidden md:flex">
                          <div className="flex flex-col items-end min-w-[100px]">
                             <span className="label-sm opacity-40 mb-1.5">Regime Status</span>
                             <div className={cn(
                               "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] border",
                               item.confidence > 90 ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-white/5 border-white/10 text-text-tertiary"
                             )}>
                                {item.confidence > 90 ? 'VERIFIED' : 'OBSERVING'}
                             </div>
                          </div>
                          <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-[1.25rem] group-hover:bg-white/[0.05] transition-all">
                            <ChevronRight className="w-5 h-5 text-text-tertiary group-hover:text-white group-hover:translate-x-1 transition-all" />
                          </div>
                       </div>
                    </Link>
                  </motion.div>
                ))}
             </motion.div>
           )}
         </AnimatePresence>
      </div>
    </div>
  )
}
