"use client"

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function MacroImpactMatrix() {
  const drivers = ["Liquidity Dial", "Regulatory Mood", "Yield Spreads", "Treasury Output"]
  const assets = ["BTC", "ETH", "Alt-L1s", "Stable Primitives"]
  
  const matrix = [
    ['DOWN', 'DOWN', 'NEUTRAL', 'UP'],
    ['UP', 'UP', 'UP', 'NEUTRAL'],
    ['DOWN', 'DOWN', 'DOWN', 'DOWN'],
    ['NEUTRAL', 'NEUTRAL', 'UP', 'UP']
  ]

  const getIcon = (state: string) => {
    if (state === 'UP') return <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
    if (state === 'DOWN') return <TrendingDown className="w-3.5 h-3.5 text-error" />
    return <Minus className="w-3.5 h-3.5 text-text-tertiary" />
  }

  return (
    <section className="mb-20">
      <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-3">
            <Info className="w-5 h-5 text-text-tertiary" />
            <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Macro Impact Matrix</h2>
         </div>
         <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest italic opacity-60">Cross-Asset Structural Calibration</span>
      </div>

      <div className="glass-card p-4 md:p-10 rounded-[3rem] border border-white/5 bg-white/1 overflow-x-auto">
         <table className="w-full min-w-[600px] border-collapse">
            <thead>
               <tr>
                  <th className="p-4 text-left border-b border-white/5"></th>
                  {assets.map(asset => (
                    <th key={asset} className="p-4 text-center border-b border-white/5">
                       <span className="text-[10px] font-bold text-white uppercase tracking-widest">{asset}</span>
                    </th>
                  ))}
               </tr>
            </thead>
            <tbody>
               {drivers.map((driver, i) => (
                 <tr key={driver} className="group hover:bg-white/2 transition-colors">
                    <td className="p-6 text-left border-b border-white/5">
                       <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors">{driver}</span>
                    </td>
                    {matrix[i].map((state, j) => (
                      <td key={j} className="p-6 border-b border-white/5 text-center">
                         <div className="flex flex-col items-center justify-center gap-1">
                            {getIcon(state)}
                            <span className={cn(
                              "text-[8px] font-bold uppercase",
                              state === 'UP' ? "text-emerald-400" : state === 'DOWN' ? "text-error" : "text-text-tertiary"
                            )}>{state}</span>
                         </div>
                      </td>
                    ))}
                 </tr>
               ))}
            </tbody>
         </table>

         <p className="mt-8 text-[10px] text-text-tertiary font-medium uppercase tracking-[0.2em] text-center italic">
            Visualizing directional pressure based on 7-day rolling structural correlation.
         </p>
      </div>
    </section>
  )
}
