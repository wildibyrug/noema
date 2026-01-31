"use client"

import { motion } from 'framer-motion'
import { Globe, Command } from 'lucide-react'
import { useState, useEffect } from 'react'
import { intelligenceService } from '@/lib/intelligence/service'
import { MacroContext } from '@/lib/intelligence/types'
import { useLatestNews } from '@/hooks/useIntelligence'

export function RelevantContext() {
  const { data: newsItems, isLoading } = useLatestNews();
  const [contexts, setContexts] = useState<MacroContext[]>([])

  useEffect(() => {
    if (newsItems) {
      setContexts(newsItems)
    }
  }, [newsItems])

  if (isLoading && contexts.length === 0) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center opacity-20">
        <Globe className="w-6 h-6 animate-spin mb-4" />
        <span className="mono-xs">Parsing Strategic Context...</span>
      </div>
    )
  }

  return (
    <section className="mb-32">
      <div className="flex items-center gap-3 mb-16">
         <Globe className="w-4 h-4 text-accent" />
         <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.3em] text-left">Strategic Relevance Layer</h2>
         <div className="flex-1 h-[px] bg-white/[0.05]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {contexts.map((ctx, i) => (
          <motion.div 
            key={ctx.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group cursor-pointer relative text-left"
          >
             <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                     <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                     <span className="text-[9px] font-bold text-accent uppercase tracking-[0.2em]">{ctx.impactSector[0]} EXPOSURE</span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-widest">{ctx.timestamp}</span>
                </div>
                <h4 className="text-2xl md:text-xl font-display font-bold text-white leading-tight group-hover:text-accent transition-colors duration-500">{ctx.title}</h4>
             </div>
             
             <div className="relative mb-8">
                <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/40 to-transparent" />
                <p className="text-sm font-medium text-text-secondary leading-relaxed pl-8 opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                   {ctx.summary}
                </p>
             </div>

             <div className="flex items-center gap-3 pl-8">
                <Command className="w-3.5 h-3.5 text-text-tertiary opacity-30" />
                <span className="text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-widest leading-none">Source: <span className="text-white">{ctx.source}</span></span>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
