"use client"

import { motion } from 'framer-motion'
import { MessageSquare, Bug, Lightbulb, Command } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'

export function AlphaFeedback() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
       <motion.button 
         whileHover={{ scale: 1.05 }}
         whileTap={{ scale: 0.95 }}
         onClick={() => setIsOpen(!isOpen)}
         className="w-14 h-14 rounded-2xl bg-accent border border-white/20 shadow-2xl flex items-center justify-center text-white"
       >
          <MessageSquare className="w-6 h-6" />
       </motion.button>

       {isOpen && (
         <motion.div 
           initial={{ opacity: 0, y: 20, scale: 0.9 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           className="absolute bottom-20 right-0 w-80 glass-card p-6 rounded-[2rem] border border-white/[0.1] shadow-2xl overflow-hidden"
         >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-2xl -z-10" />
            <div className="flex items-center gap-3 mb-6">
               <Command className="w-4 h-4 text-accent" />
               <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">Alpha Feedback Loop</h3>
            </div>

            <div className="space-y-3">
               <FeedbackItem icon={Bug} label="Report Telemetry Error" color="text-red-400" />
               <FeedbackItem icon={Lightbulb} label="Suggest Insight Node" color="text-amber-400" />
               <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/[0.05]">
                  <p className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest mb-3 opacity-40">System Efficiency</p>
                  <p className="text-[11px] font-medium text-white italic">"The causal graph for DeFi LPs is extremely clear. Suggest adding liquidity trap detection."</p>
               </div>
            </div>

            <button className="w-full mt-6 py-3 bg-white text-background rounded-xl text-[10px] font-bold uppercase tracking-widest">
               Submit Observation
            </button>
         </motion.div>
       )}
    </div>
  )
}

function FeedbackItem({ icon: Icon, label, color }: { icon: any, label: string, color: string }) {
  return (
    <button className="w-full p-4 bg-white/[0.02] border border-white/[0.05] rounded-2xl hover:bg-white/[0.05] transition-all flex items-center gap-4 group text-left">
       <Icon className={clsx("w-4 h-4", color)} />
       <span className="text-[10px] font-bold text-text-secondary group-hover:text-white uppercase tracking-widest transition-colors">{label}</span>
    </button>
  )
}
