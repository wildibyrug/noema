"use client"

import { motion } from 'framer-motion'
import { Star, Bell, Share2, ArrowRight } from 'lucide-react'

export function AssetActionBar() {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card p-2 px-6 rounded-full border border-white/10 bg-surface/80 backdrop-blur-2xl shadow-2xl flex items-center gap-6"
      >
        <button className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold text-white uppercase tracking-widest hover:text-accent transition-colors border-r border-white/10 pr-6">
           <Star className="w-4 h-4 text-accent" /> Watch Asset
        </button>
        
        <button className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold text-white uppercase tracking-widest hover:text-accent transition-colors group">
           <Bell className="w-4 h-4 text-text-tertiary group-hover:text-accent transition-colors" /> Set Behavior Alert
        </button>

        <div className="w-[1px] h-4 bg-white/10" />

        <button className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold text-white uppercase tracking-widest hover:text-accent transition-colors group">
           <Share2 className="w-4 h-4 text-text-tertiary group-hover:text-accent transition-colors" /> Share Intelligence
        </button>
      </motion.div>
    </div>
  )
}
