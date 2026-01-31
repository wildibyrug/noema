"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Globe, Check } from 'lucide-react'
import { useUIStore, ChainID } from '@/store/useUIStore'
import { clsx } from 'clsx'

export const CHAINS: { id: ChainID; name: string; color: string; icon?: string }[] = [
  { id: 'ALL', name: 'All Networks', color: 'bg-accent' },
  { id: 'Ethereum', name: 'Ethereum', color: 'bg-indigo-500' },
  { id: 'Solana', name: 'Solana', color: 'bg-emerald-500' },
  { id: 'Polygon', name: 'Polygon', color: 'bg-purple-500' },
  { id: 'Arbitrum', name: 'Arbitrum', color: 'bg-blue-400' },
  { id: 'Optimism', name: 'Optimism', color: 'bg-red-500' },
  { id: 'Base', name: 'Base', color: 'bg-blue-600' },
]

export function ChainSelector() {
  const { selectedChain, setSelectedChain } = useUIStore()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const currentChain = CHAINS.find(c => c.id === selectedChain) || CHAINS[0]

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-4 py-2 bg-white/[0.03] border border-white/[0.05] rounded-xl hover:bg-white/[0.06] hover:border-white/[0.1] transition-all duration-200 group active:scale-95"
      >
        {currentChain.icon ? (
          <img src={currentChain.icon} alt={currentChain.name} className="w-4 h-4 object-contain rounded-full" />
        ) : (
          <div className={clsx("w-2 h-2 rounded-full", currentChain.color)} />
        )}
        <span className="text-[10px] font-bold text-white uppercase tracking-widest">{currentChain.name}</span>
        <ChevronDown className={clsx("w-3.5 h-3.5 text-text-tertiary transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 mt-3 w-56 glass-card p-2 rounded-2xl border border-white/[0.08] shadow-2xl z-50 overflow-hidden"
          >
              <div className="p-3 mb-1">
                 <p className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest">Select Network Context</p>
              </div>
              <div className="space-y-1">
                {CHAINS.map((chain) => (
                  <button
                    key={chain.id}
                    onClick={() => {
                      setSelectedChain(chain.id)
                      setIsOpen(false)
                    }}
                    className={clsx(
                      "w-full flex items-center justify-between p-3 rounded-xl transition-all duration-150 group",
                      selectedChain === chain.id ? "bg-white/[0.05] text-white" : "hover:bg-white/[0.03] text-text-secondary hover:text-white"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {chain.icon ? (
                        <img src={chain.icon} alt={chain.name} className="w-4 h-4 object-contain rounded-full" />
                      ) : (
                        <div className={clsx("w-1.5 h-1.5 rounded-full", chain.color)} />
                      )}
                      <span className="text-[10px] font-bold uppercase tracking-widest">{chain.name}</span>
                    </div>
                    {selectedChain === chain.id && <Check className="w-3.5 h-3.5 text-accent" />}
                  </button>
                ))}
              </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
