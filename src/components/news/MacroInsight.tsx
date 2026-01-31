"use client"

import { motion } from 'framer-motion'
import { Sparkles, Activity } from 'lucide-react'
import { useLatestNews } from '@/hooks/useIntelligence'

export function MacroInsight() {
  const { data: news, isLoading } = useLatestNews();

  if (isLoading || !news || news.length === 0) {
    return (
      <div className="w-full h-48 glass-card rounded-[3rem] border border-white/5 animate-pulse mb-20" />
    );
  }

  const primaryInsight = news[0];

  return (
    <section className="mb-20">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="glass-card p-10 rounded-[3rem] border border-accent/20 bg-gradient-to-br from-accent/5 to-transparent relative overflow-hidden group active:scale-[0.99] transition-transform duration-200"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[100px] -z-10" />
        
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 text-left">
            <div className="flex items-center gap-3 mb-6">
               <div className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] font-bold text-accent uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> Strategic Macro Insight
               </div>
               <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">Confidence: 94%</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tighter leading-tight max-w-4xl group-hover:text-accent transition-colors duration-200">
              {primaryInsight.title}
            </h2>
            
            <p className="text-lg text-text-secondary leading-relaxed max-w-4xl italic border-l-2 border-accent/20 pl-8 mb-8 opacity-80 group-hover:opacity-100 transition-opacity duration-200">
              &ldquo;{primaryInsight.summary}&rdquo;
            </p>

            <div className="flex flex-wrap items-center gap-4">
               <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-text-tertiary uppercase tracking-widest">
                  Structural Impact: {primaryInsight.impactSector.join(' & ')}
               </div>
               <div className="flex gap-2">
                  {primaryInsight.affectedChains.map(chain => (
                    <div key={chain} className="px-3 py-1 bg-accent/5 border border-accent/10 rounded-lg text-[9px] font-bold text-accent uppercase tracking-widest">{chain}</div>
                  ))}
               </div>
            </div>
          </div>
          
          <div className="hidden lg:flex w-48 h-48 rounded-[3rem] border border-white/5 bg-white/2 items-center justify-center relative group-hover:scale-105 transition-all duration-300">
             <Activity className="w-12 h-12 text-accent" />
             <div className="absolute inset-0 border border-accent/20 rounded-[3rem] animate-pulse" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
