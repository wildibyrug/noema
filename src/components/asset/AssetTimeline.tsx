"use client"

import { motion } from 'framer-motion'
import { History, Zap, ShieldCheck, Waves, TrendingUp, Radio, Activity } from 'lucide-react'
import { useAssetNews } from '@/hooks/useIntelligence'

interface AssetTimelineProps {
  symbol: string;
}

export function AssetTimeline({ symbol }: AssetTimelineProps) {
  const { data: newsItems, isLoading } = useAssetNews(symbol);

  if (isLoading) {
    return (
      <div className="w-full h-32 flex items-center justify-center opacity-20">
        <Activity className="w-6 h-6 animate-pulse" />
      </div>
    )
  }

  const events = newsItems?.map(item => ({
    time: item.timestamp,
    title: item.title,
    desc: item.summary,
    icon: item.sentiment === 'POSITIVE' ? TrendingUp : item.sentiment === 'NEGATIVE' ? ShieldCheck : History,
    color: item.sentiment === 'POSITIVE' ? "text-emerald-400" : item.sentiment === 'NEGATIVE' ? "text-red-400" : "text-white"
  })) || []

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <History className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Structural Timeline</h2>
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
                    <div className={`w-10 h-10 rounded-xl bg-background border border-white/10 flex items-center justify-center ${event.color} group-hover:border-white/20 transition-colors`}>
                       <event.icon className="w-5 h-5" />
                    </div>
                 </div>
                 
                 <div className="flex-1 text-left pt-1">
                    <div className="flex items-center gap-3 mb-1">
                       <span className="text-[10px] font-mono text-text-tertiary uppercase">{event.time}</span>
                       <div className="h-[1px] flex-1 bg-white/5" />
                    </div>
                    <h4 className="text-base font-bold text-white mb-2 group-hover:text-accent transition-colors">{event.title}</h4>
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
