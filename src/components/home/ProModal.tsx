"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { Rocket, Check, X, Crown, Command } from 'lucide-react'

interface ProModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ProModal({ isOpen, onClose }: ProModalProps) {
  const features = [
    "Institutional Whale Cluster Tracking",
    "Real-time Behavioral Intent Alerts",
    "Deep Reasoning AI Expansion (Unlimited)",
    "Cross-chain Liquidity Flow Maps",
    "Priority Execution Alpha Signals"
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040507]/90 backdrop-blur-md z-[200]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center p-6 z-[201] pointer-events-none">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-xl bg-background border border-white/[0.08] rounded-[3rem] overflow-hidden shadow-[0_50px_150px_rgba(59,130,246,0.2)] pointer-events-auto relative"
            >
               {/* Header Decoration */}
               <div className="h-44 bg-gradient-to-br from-accent to-indigo-700 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <motion.div 
                        initial={{ rotate: 10, scale: 0.8 }}
                        animate={{ rotate: 12, scale: 1 }}
                        className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 flex items-center justify-center shadow-2xl"
                     >
                        <Crown className="w-12 h-12 text-white -rotate-12 drop-shadow-lg" />
                     </motion.div>
                  </div>
                  
                  {/* Floating particles */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-white/40 rounded-full"
                      animate={{ 
                        x: [0, 100, 0], 
                        y: [0, -i * 20, 0],
                        opacity: [0, 0.5, 0]
                      }}
                      transition={{ duration: 3 + i, repeat: Infinity }}
                      style={{ top: `${20 + i * 10}%`, left: `${10 + i * 15}%` }}
                    />
                  ))}
               </div>

               <div className="p-10 lg:p-14 text-center relative">
                  <button 
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2.5 hover:bg-white/5 rounded-full transition-all text-white/20 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
                    <Command className="w-3.5 h-3.5 text-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Institutional Tier Access</span>
                  </div>
                  <h2 className="text-4xl font-display font-bold text-white mb-3 tracking-tighter">NOEMA <span className="text-accent underline decoration-accent/20 underline-offset-8">PRO</span></h2>
                  <p className="text-text-secondary font-medium text-base mb-10 opacity-70">Unlock the complete causal awareness layer of global markets.</p>

                  <div className="space-y-4 mb-12 text-left bg-white/[0.02] border border-white/[0.05] p-8 rounded-[2rem]">
                     {features.map((feature, i) => (
                       <motion.div 
                         key={i} 
                         initial={{ opacity: 0, x: -10 }}
                         animate={{ opacity: 1, x: 0 }}
                         transition={{ delay: 0.3 + i * 0.1 }}
                         className="flex items-center gap-4"
                       >
                          <div className="w-6 h-6 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                             <Check className="w-3.5 h-3.5 text-accent" />
                          </div>
                          <span className="text-sm font-medium text-white/80">{feature}</span>
                       </motion.div>
                     ))}
                  </div>

                  <div className="bg-gradient-to-br from-white/[0.04] to-transparent border border-white/[0.08] rounded-[2rem] p-8 mb-10 flex items-center justify-between">
                     <div className="text-left">
                        <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] mb-2 block">Founding Member Rate</span>
                        <div className="flex items-baseline gap-2">
                           <span className="text-5xl font-display font-bold text-white tabular-nums">$49</span>
                           <span className="text-text-tertiary text-sm font-bold uppercase tracking-widest">/ Month</span>
                        </div>
                     </div>
                     <div className="px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-[9px] font-bold text-accent uppercase tracking-widest">
                        LIMITED TIME
                     </div>
                  </div>

                  <button className="w-full py-5 bg-white text-background font-bold rounded-2.5xl text-[11px] uppercase tracking-widest hover:bg-accent hover:text-white transition-all shadow-2xl flex items-center justify-center gap-3 group active:scale-[0.98]">
                     Activate Institutional Access <Rocket className="w-4.5 h-4.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>

                  <p className="mt-8 text-[9px] text-text-tertiary font-bold uppercase tracking-[0.2em] opacity-40">
                     Trusted by 450+ Private Alliances • Cancel Anytime
                  </p>
               </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
