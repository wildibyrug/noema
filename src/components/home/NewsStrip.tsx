"use client"

import { motion } from 'framer-motion'
import { ExternalLink, Globe, Command } from 'lucide-react'
import { useState, useEffect } from 'react'
import { intelligenceService } from '@/lib/intelligence/service'
import { MacroContext } from '@/lib/intelligence/types'
import { useLatestNews } from '@/hooks/useIntelligence'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function NewsStrip() {
   const { data: news, isLoading } = useLatestNews();

   if (isLoading && news.length === 0) {
     return (
       <div className="w-full h-48 flex items-center justify-center opacity-20 border border-white/[0.05] rounded-[3rem] mb-24">
          <Globe className="w-8 h-8 animate-pulse" />
       </div>
     )
   }

   return (
     <section className="mb-40">
        <div className="flex items-center gap-4 mb-12">
           <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-text-tertiary">
              <Globe className="w-5 h-5" />
           </div>
           <div className="text-left">
              <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Global Intelligence Context</h2>
              <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-60">Verified Macro Narratives Strip</p>
           </div>
           <div className="flex-1 h-[px] bg-white/[0.05] ml-8" />
        </div>

        <div className="space-y-6">
           {news.map((item, i) => (
             <motion.div 
               key={item.id} 
               initial={{ opacity: 0, scale: 0.98 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
               className="flex flex-col md:flex-row md:items-center justify-between p-10 glass-card border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] rounded-[2.5rem] transition-all cursor-pointer group relative overflow-hidden"
             >
                <div className="absolute top-0 left-0 w-32 h-32 bg-accent/[0.02] blur-3xl -z-10" />
                
                <div className="max-w-4xl text-left">
                  <div className="flex items-center gap-4 mb-4">
                     <span className="text-[9px] font-mono font-bold text-accent uppercase tracking-widest px-3 py-1 bg-accent/5 border border-accent/10 rounded-full">{item.source}</span>
                     <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                     <span className="text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-widest opacity-60">{item.timestamp}</span>
                  </div>
                  <h4 className="text-xl md:text-2xl font-display font-bold text-white mb-2 leading-tight group-hover:text-accent transition-colors duration-500 flex items-center gap-4">
                    {item.title}
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all text-accent" />
                  </h4>
                  <p className="text-sm font-medium text-text-secondary leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity duration-500 truncate max-w-3xl">
                     {item.summary}
                  </p>
                </div>
                
                <div className="mt-8 md:mt-0 flex flex-col items-end gap-3 shrink-0">
                   <div className="flex gap-2">
                      {item.impactSector.map(sector => (
                         <span key={sector} className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[9px] uppercase tracking-widest text-text-tertiary font-bold group-hover:text-white group-hover:border-white/20 transition-all">
                            {sector}
                         </span>
                      ))}
                   </div>
                   <div className="flex items-center gap-2">
                       <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest opacity-40">Sentiment</span>
                       <div className={cn(
                          "w-2 h-2 rounded-full",
                          item.sentiment === 'POSITIVE' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : 
                          item.sentiment === 'NEGATIVE' ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" : "bg-white/40"
                       )} />
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        <div className="mt-20 pt-12 border-t border-white/[0.05] flex flex-col items-center">
           <div className="flex items-center gap-3 opacity-30">
              <Command className="w-4 h-4" />
              <p className="text-[10px] uppercase font-bold tracking-[0.4em] font-mono italic">Strategic Narrative Synchronization Active</p>
           </div>
        </div>
     </section>
   )
}
