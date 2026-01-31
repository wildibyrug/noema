"use client"

import { motion } from 'framer-motion'
import { ArrowRight, Compass, Command } from 'lucide-react'

export function Hero3D({ onExplore }: { onExplore?: () => void }) {
  return (
    <div className="relative w-full min-h-[95vh] flex flex-col items-center justify-center text-center overflow-hidden">
      
      {/* Structural accent blurs */}
      <div className="absolute top-[20%] left-[-5%] w-[40vw] h-[40vw] bg-accent/10 blur-[150px] rounded-full animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-5%] w-[30vw] h-[30vw] bg-indigo-500/5 blur-[150px] rounded-full animate-pulse-slow delay-1000" />

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-7xl px-8"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-col items-center justify-center gap-6 mb-12"
        >
           <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center backdrop-blur-md shadow-[0_0_30px_rgba(59,130,246,0.2)]">
             <Command className="w-8 h-8 text-white" />
           </div>
           <span className="px-6 py-2 rounded-full bg-accent/5 border border-accent/20 text-[10px] uppercase font-bold tracking-[0.5em] text-accent backdrop-blur-md">
             Cognitive Awareness Layer 01
           </span>
        </motion.div>

        <h1 className="text-8xl md:text-10xl lg:text-[160px] font-display font-bold tracking-tighter text-white mb-12 leading-[0.75] select-none">
          KNOW THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-white/20">CAUSALITY.</span>
        </h1>

        <p className="text-text-secondary text-xl md:text-3xl max-w-4xl mx-auto mb-20 leading-[1.3] font-medium tracking-tight opacity-80">
          Dissect structural shifts and capital intent with institutional-grade <span className="text-white font-bold italic underline decoration-accent/40 decoration-4 underline-offset-[12px]">behavioral logic</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8">
           <button 
             onClick={onExplore}
             className="px-14 py-6 bg-accent text-white font-bold rounded-2xl hover:bg-white hover:text-background transition-all flex items-center gap-4 shadow-[0_20px_50px_rgba(58,111,247,0.3)] group/btn active:scale-95 text-xs uppercase tracking-[0.2em]"
           >
              Initialize Terminal <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
           </button>
           
           <button 
             onClick={onExplore}
             className="px-14 py-6 bg-white/[0.03] border border-white/[0.1] text-white font-bold rounded-2xl hover:bg-white/[0.08] hover:border-white/20 transition-all backdrop-blur-xl text-xs uppercase tracking-[0.2em]"
           >
              Intelligence Feed
           </button>
        </div>
      </motion.div>

      {/* Floating 3D Cards Simulation - Refined */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
         <FloatingCard 
            label="Whale Intent" 
            value="Aggressive"
            sub="Cluster #142"
            delay={0} 
            position={{ top: '15%', left: '10%' }} 
            rotate={-8}
         />
         <FloatingCard 
            label="Regime" 
            value="Rotation"
            sub="Structural"
            delay={0.5} 
            position={{ top: '65%', left: '12%' }} 
            rotate={10}
         />
         <FloatingCard 
            label="Liquidity" 
            value="Thinning"
            sub="Critical"
            delay={1} 
            position={{ top: '25%', right: '12%' }} 
            rotate={6}
         />
         <FloatingCard 
            label="Risk Factor" 
            value="High"
            sub="Concentrated"
            delay={1.5} 
            position={{ bottom: '15%', right: '10%' }} 
            rotate={-12}
         />
      </div>

      {/* Perspective Floor - Cleaner */}
      <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-background to-transparent z-0 overflow-hidden opacity-40">
         <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[240%] h-[400px] border-t border-white/[0.05] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] [transform:rotateX(65deg)]">
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
         </div>
      </div>
    </div>
  )
}

function FloatingCard({ label, value, sub, delay, position, rotate }: any) {
  return (
    <motion.div 
      style={{ ...position, position: 'absolute', rotate: `${rotate}deg` }}
      animate={{ 
        y: [0, -30, 0],
        rotate: [rotate, rotate + 2, rotate]
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay }}
      className="hidden xl:block glass-card p-5 rounded-2xl border border-white/[0.05] bg-white/[0.02] min-w-[200px] text-left"
    >
      <div className="label-sm mb-1 opacity-50">{label}</div>
      <div className="text-xl font-display font-bold text-white mb-1">{value}</div>
      <div className="mono-xs opacity-40">{sub}</div>
    </motion.div>
  )
}
