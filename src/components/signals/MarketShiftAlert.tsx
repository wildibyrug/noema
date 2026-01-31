"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Zap, ArrowRight, X, ShieldAlert } from 'lucide-react'
import { useState } from 'react'

export function MarketShiftAlert() {
  const [isVisible, setIsVisible] = useState(true)

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)', transition: { duration: 0.3 } }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] w-full max-w-3xl px-6"
        >
          <div className="bg-[#110404]/80 backdrop-blur-2xl border border-red-500/20 rounded-[2.5rem] p-8 lg:p-10 shadow-[0_40px_100px_rgba(239,68,68,0.15)] flex flex-col md:flex-row items-center gap-10 relative overflow-hidden group">
             {/* Dynamic Risk Background */}
             <div className="absolute inset-0 bg-gradient-to-r from-red-500/[0.03] to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
             <motion.div 
               animate={{ opacity: [0.1, 0.3, 0.1] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute -top-24 -left-24 w-64 h-64 bg-red-500/10 blur-[80px] rounded-full" 
             />
             
             <div className="relative shrink-0 w-20 h-20 rounded-3xl bg-red-500 border-4 border-white/10 flex items-center justify-center shadow-2xl">
                <ShieldAlert className="w-10 h-10 text-white" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center animate-ping opacity-75">
                   <div className="w-2 h-2 bg-red-500 rounded-full" />
                </div>
             </div>

             <div className="relative flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2.5 mb-3">
                   <Zap className="w-3.5 h-3.5 text-red-400 fill-red-400" />
                   <span className="text-[10px] uppercase font-bold text-red-500 tracking-[0.4em]">Structural Risk Alert</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-display font-bold text-white mb-2 leading-tight tracking-tight">Deep Liquidity Evacuation</h3>
                <p className="text-sm font-medium text-red-100/40 leading-relaxed max-w-md">
                  Tier-1 Market Makers are de-risking across major L2 bridges. Probability of structural drawdown has exceeded 85.4%.
                </p>
             </div>

             <div className="relative flex flex-col sm:flex-row md:flex-col gap-3 min-w-[180px] w-full md:w-auto">
                <button className="flex-1 px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl text-[11px] uppercase tracking-widest transition-all flex items-center justify-center gap-2.5 shadow-xl shadow-red-900/20">
                   Analyze Shift <ArrowRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsVisible(false)}
                  className="flex-1 px-8 py-4 bg-white/[0.03] border border-white/[0.05] text-white/40 font-bold rounded-2xl text-[10px] uppercase tracking-widest hover:bg-white/[0.08] hover:text-white transition-all backdrop-blur-xl"
                >
                   Acknowledge
                </button>
             </div>
             
             <button 
               onClick={() => setIsVisible(false)}
               className="absolute top-6 right-6 text-white/10 hover:text-white transition-all p-2 hover:bg-white/5 rounded-full"
             >
               <X className="w-4 h-4" />
             </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
