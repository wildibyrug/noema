"use client"

import { motion } from 'framer-motion'
import { ShieldCheck, ArrowRight, Fingerprint, Command } from 'lucide-react'
import { useState, useEffect } from 'react'
import { intelligenceService } from '@/lib/intelligence/service'
import { Entity } from '@/lib/intelligence/types'
import { useTopEntities } from '@/hooks/useIntelligence'

export function EntitiesWatch() {
   const { data: topEntities, isLoading } = useTopEntities();
   const [entities, setEntities] = useState<Entity[]>([])

   useEffect(() => {
     if (topEntities) {
       setEntities(topEntities.slice(0, 4))
     }
   }, [topEntities])

   if (isLoading && entities.length === 0) {
     return (
       <div className="w-full h-64 flex items-center justify-center opacity-20 border border-white/[0.05] rounded-[3rem] mb-24">
          <Fingerprint className="w-8 h-8 animate-pulse" />
       </div>
     )
   }

   return (
     <section className="mb-32">
       <div className="flex items-center justify-between mb-12">
         <div className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center text-indigo-400">
             <Fingerprint className="w-5 h-5" />
           </div>
           <div className="text-left">
             <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Institutional Behavioral Clusters</h2>
             <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-60">High-Priority Awareness Targets</p>
           </div>
         </div>
         <button className="text-[10px] font-bold text-text-tertiary hover:text-white transition-all duration-200 uppercase tracking-[0.3em] flex items-center gap-4 group active:scale-95">
           Entity Registry <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
         </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         {entities.map((entity, i) => (
           <motion.div 
             key={entity.id} 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: i * 0.05, duration: 0.3, ease: "easeOut" }}
             className="glass-card p-8 rounded-[2.5rem] border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-200 cursor-pointer group relative overflow-hidden active:scale-95"
           >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/[0.02] blur-3xl -z-10" />
              
              <div className="flex items-center gap-5 mb-8">
                 <div className="w-12 h-12 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center text-indigo-400 shadow-xl shadow-indigo-500/5 transition-transform duration-200 group-hover:scale-110">
                    <ShieldCheck className="w-6 h-6" />
                 </div>
                 <div className="text-left">
                    <div className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-widest opacity-40">{entity.address?.slice(0, 8)}...</div>
                    <span className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors duration-200 block mt-1 tracking-tight">{entity.name}</span>
                 </div>
              </div>
              
              <div className="space-y-4 mb-8">
                 <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/[0.05] group-hover:border-indigo-500/20 transition-all duration-200">
                    <p className="text-[11px] font-medium text-text-secondary leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity duration-200">
                       "Strategic behavior cluster identified through multi-hop transactional layering and coordinated exits."
                    </p>
                 </div>
                 <div className="flex flex-wrap gap-2">
                    {entity.tags.slice(0, 2).map(tag => (
                       <span key={tag} className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest py-1 px-2 bg-indigo-500/5 rounded-full border border-indigo-500/10">
                          {tag}
                       </span>
                    ))}
                 </div>
              </div>

              <div className="pt-6 border-t border-white/[0.05] flex items-center justify-between">
                 <div className="flex flex-col">
                    <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest opacity-40 mb-1">State</span>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">{entity.type.replace('_', ' ')}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="text-[9px] font-mono font-bold text-text-tertiary mr-2 opacity-50">{entity.confidence}%</div>
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                 </div>
              </div>
           </motion.div>
         ))}
       </div>

       <div className="mt-16 flex justify-center">
          <div className="px-6 py-3 bg-white/[0.02] border border-white/[0.05] rounded-full flex items-center gap-4 text-[10px] font-bold text-text-tertiary uppercase tracking-[0.3em]">
             <Command className="w-4 h-4" />
             Recursive Behavioral Pattern Recognition Engine V3.2 Active
          </div>
       </div>
     </section>
   )
}
