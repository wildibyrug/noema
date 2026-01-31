"use client"

import { motion } from 'framer-motion'
import { Search, Compass, Shield, Zap, Target } from 'lucide-react'

interface FirstTimeStateProps {
  onExplore: () => void
}

export function FirstTimeState({ onExplore }: FirstTimeStateProps) {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Search Bar Visual Only */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-3xl px-6 mb-24"
      >
        <div className="relative group">
           <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-indigo-500/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
           <div className="relative bg-[#0A0C10]/80 backdrop-blur-2xl p-1.5 rounded-[2rem] border border-white/[0.05] flex items-center gap-6 shadow-2xl group-hover:border-white/[0.1] transition-all">
              <Search className="w-6 h-6 text-text-tertiary ml-6" />
              <input 
                type="text" 
                placeholder="Ask NOEMA 'Why did institutional volume spike on Arbitrum?'"
                className="bg-transparent border-none focus:ring-0 text-white placeholder:text-text-tertiary/40 flex-1 py-5 text-xl font-display font-medium"
                onFocus={onExplore}
              />
              <button 
                onClick={onExplore}
                className="bg-white text-background px-8 py-5 rounded-[1.5rem] font-bold text-xs uppercase tracking-widest mr-1.5 hover:bg-accent hover:text-white transition-all shadow-lg active:scale-95"
              >
                Analyze
              </button>
           </div>
        </div>
      </motion.div>

      {/* Suggested Reasoning Triggers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl px-6">
         <TriggerCard 
            icon={<Compass className="w-5 h-5" />}
            title="Structural Rotation"
            desc="Capital is exiting L1s to enter centralized compute primitives."
            delay={1}
            tag="FLOW"
         />
         <TriggerCard 
            icon={<Zap className="w-5 h-5" />}
            title="Liquidity Squeeze"
            desc="Oversold conditions in NFT floor prices vs ETH benchmark."
            delay={1.1}
            tag="DEFENSIVE"
         />
         <TriggerCard 
            icon={<Shield className="w-5 h-5" />}
            title="Entity Confidence"
            desc="Tier-1 clusters are accumulating at this support level."
            delay={1.2}
            tag="BEHAVIOR"
         />
      </div>
      
      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={onExplore}
        className="mt-20 text-text-tertiary hover:text-white transition-all text-[10px] uppercase tracking-[0.4em] font-bold flex items-center gap-4 group"
      >
        <div className="h-[1px] w-8 bg-white/10 group-hover:w-12 group-hover:bg-accent transition-all" />
        Explore Network Telemetry
        <div className="h-[1px] w-8 bg-white/10 group-hover:w-12 group-hover:bg-accent transition-all" />
      </motion.button>
    </div>
  )
}

function TriggerCard({ icon, title, desc, delay, tag }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8 }}
      className="p-8 glass-card rounded-[2.5rem] border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.1] transition-all group cursor-pointer text-left"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform shadow-lg shadow-accent/5">
          {icon}
        </div>
        <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest px-2 py-0.5 border border-white/5 rounded-full">{tag}</span>
      </div>
      <h4 className="text-xl font-display font-bold text-white mb-2 tracking-tight group-hover:text-accent transition-colors">{title}</h4>
      <p className="text-sm font-medium text-text-secondary leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">{desc}</p>
    </motion.div>
  )
}

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="relative w-32 h-32 mb-12">
         {/* Perspective rings */}
         {[1, 2, 3].map(i => (
           <motion.div 
             key={i}
             className="absolute inset-0 rounded-[2.5rem] border border-accent/20"
             animate={{ 
               rotate: 360 * (i % 2 === 0 ? 1 : -1),
               scale: [1, 1.05, 1],
               opacity: [0.2, 0.5, 0.2]
             }}
             transition={{ 
               rotate: { duration: 10 / i, repeat: Infinity, ease: "linear" },
               scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
             }}
           />
         ))}
         
         <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
               animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
               transition={{ duration: 2, repeat: Infinity }}
            >
               <Target className="w-8 h-8 text-white opacity-40" />
            </motion.div>
         </div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <h2 className="text-white font-mono text-[10px] font-bold uppercase tracking-[0.5em] mb-6">Calibrating Cognitive Awareness Layer</h2>
        <div className="flex gap-2 justify-center">
           {[...Array(4)].map((_, i) => (
             <motion.div 
               key={i}
               className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
               animate={{ 
                 scale: [1, 1.5, 1], 
                 opacity: [0.2, 1, 0.2],
                 backgroundColor: ['#3B82F6', '#60A5FA', '#3B82F6']
               }}
               transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
             />
           ))}
        </div>
      </motion.div>
    </div>
  )
}
