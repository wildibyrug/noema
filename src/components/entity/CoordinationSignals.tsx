"use client"

import { motion } from 'framer-motion'
import { Link2, ShieldAlert, Users, Zap, Command, Share2, Activity } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

import { useEntitySignals } from '@/hooks/useIntelligence'

interface CoordinationSignalsProps {
  id: string;
}

export function CoordinationSignals({ id }: CoordinationSignalsProps) {
  const { data: rawSignals } = useEntitySignals(id);

  const signals = rawSignals ? rawSignals.map(s => ({
    title: s.title,
    desc: s.summary,
    risk: s.severity === 'CRITICAL' ? 'HIGH' : s.severity === 'HIGH' ? 'MODERATE' : 'LOW',
    color: s.severity === 'CRITICAL' ? "text-red-400" : "text-amber-400",
    type: s.type.toUpperCase().replace(/\s+/g, '_'),
    score: s.confidence
  })) : [];

  return (
    <section className="mb-24">
      <div className="flex items-center gap-4 mb-10">
         <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Users className="w-5 h-5" />
         </div>
         <div className="text-left">
            <h2 className="text-[10px] font-bold text-white uppercase tracking-[0.35em]">Coordination & Network Signals</h2>
            <p className="text-[9px] font-mono text-text-tertiary uppercase tracking-widest mt-1 opacity-50">Behavioral pattern link analysis</p>
         </div>
         <div className="flex-1 h-[1px] bg-white/[0.05] ml-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {signals.map((signal, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card p-10 lg:p-12 rounded-[3.5rem] border border-white/[0.08] bg-white/[0.01] text-left relative overflow-hidden group hover:bg-white/[0.03] transition-all duration-700 shadow-2xl"
          >
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                   <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-400 group-hover:scale-110 transition-transform">
                      <Link2 className="w-5 h-5" />
                   </div>
                   <div>
                      <span className="text-[9px] font-mono font-bold text-text-tertiary uppercase tracking-widest block mb-1 opacity-50">{signal.type}</span>
                      <h4 className="text-xl font-display font-bold text-white tracking-tight">{signal.title}</h4>
                   </div>
                </div>
                <div className={cn(
                  "px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border shadow-lg",
                  signal.risk === 'HIGH' ? "bg-red-500/10 border-red-500/20 text-red-400 shadow-red-500/5" : "bg-amber-500/10 border-amber-500/20 text-amber-400 shadow-amber-500/5"
                )}>
                   {signal.risk} RISK
                </div>
             </div>
             
             <div className="relative p-6 bg-white/[0.02] border border-white/[0.05] rounded-[2rem] mb-10 group-hover:bg-white/[0.04] transition-all">
                <p className="text-sm font-medium text-text-secondary leading-relaxed italic opacity-80 group-hover:opacity-100 transition-opacity">
                   &ldquo;{signal.desc}&rdquo;
                </p>
             </div>

             <div className="flex items-center justify-between pt-8 border-t border-white/[0.05]">
                <div className="flex flex-col gap-1">
                   <span className="text-[9px] font-bold text-text-tertiary uppercase tracking-[0.3em] opacity-40 font-mono">Overlap Sequence Score</span>
                   <div className="flex items-center gap-3">
                      <div className="text-2xl font-display font-bold text-white tabular-nums">{signal.score}%</div>
                      <div className="w-24 h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                         <div className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" style={{ width: `${signal.score}%` }} />
                      </div>
                   </div>
                </div>
                <button className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text-tertiary hover:text-white transition-all hover:bg-white/[0.08] hover:border-white/[0.2]">
                   <Share2 className="w-4 h-4" />
                </button>
             </div>

             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/[0.02] blur-3xl -z-10 group-hover:bg-indigo-500/[0.05] transition-all" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
