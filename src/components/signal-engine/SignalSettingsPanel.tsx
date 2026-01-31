"use client"

import { motion } from 'framer-motion'
import { Settings2, Bell, Shield, Sliders } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs))
}

export function SignalSettingsPanel() {
  const [sensitivity, setSensitivity] = useState(50)
  
  const getSensitivityLabel = (val: number) => {
    if (val < 33) return { label: "Conservative", desc: "Only high-confidence systemic shifts. Minimal noise." }
    if (val < 66) return { label: "Balanced", desc: "Covers all key entity rotations and structural changes." }
    return { label: "Aggressive", desc: "Includes early-stage behavior shifts with lower historical confirmation." }
  }

  const { label, desc } = getSensitivityLabel(sensitivity)

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
         <Sliders className="w-5 h-5 text-text-tertiary" />
         <h2 className="text-sm font-bold text-white uppercase tracking-widest text-left">Signal Engine Personalization</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sensitivity Control */}
        <div className="lg:col-span-8 glass-card p-10 rounded-[3rem] border border-white/5 bg-white/1 text-left relative overflow-hidden group">
           <div className="flex items-center justify-between mb-12">
              <div>
                 <h4 className="text-xl font-bold text-white mb-2">Sensitivity Engine</h4>
                 <p className="text-sm text-accent font-bold uppercase tracking-widest">{label} Mode active</p>
              </div>
              <Shield className="w-6 h-6 text-text-tertiary opacity-30" />
           </div>

           <div className="relative mb-12">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sensitivity}
                onChange={(e) => setSensitivity(parseInt(e.target.value))}
                className="w-full h-2 bg-white/5 rounded-full appearance-none cursor-pointer accent-accent"
              />
              <div className="flex justify-between mt-4 text-[8px] font-bold text-text-tertiary uppercase tracking-widest">
                 <span>Conservative</span>
                 <span>Balanced</span>
                 <span>Aggressive</span>
              </div>
           </div>

           <p className="text-sm text-text-secondary leading-relaxed bg-white/2 p-6 rounded-2xl border border-white/5 italic">
              "{desc}"
           </p>

           <div className="mt-8 flex items-center gap-4 p-4 border border-error/20 bg-error/5 rounded-2xl">
              <Bell className="w-4 h-4 text-error" />
              <p className="text-[10px] font-bold text-error uppercase tracking-widest">
                Systemic High-Risk Alerts cannot be silenced.
              </p>
           </div>
        </div>

        {/* Channels */}
        <div className="lg:col-span-4 space-y-6">
           <div className="glass-card p-8 rounded-[2.5rem] border border-white/5 bg-white/1 flex flex-col items-start h-full">
              <h5 className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-6">Delivery Channels</h5>
              <div className="space-y-4 w-full">
                 {['In-App (Primary)', 'Email (Daily Digest)', 'Institutional Webhooks'].map((c, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-white/2 rounded-2xl border border-white/5">
                      <span className="text-xs font-bold text-white">{c}</span>
                      <div className="w-8 h-4 bg-accent/20 rounded-full relative flex items-center px-1">
                         <div className="w-2.5 h-2.5 bg-accent rounded-full absolute right-1" />
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}
