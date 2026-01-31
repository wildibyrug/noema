"use client"

import { motion } from 'framer-motion'
import { Activity, Shield, Zap, TrendingUp, Radio, Globe, Layout, AlignLeft } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'

interface SidebarProps {
  onNavigate: (sectionId: string) => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const [activeId, setActiveId] = useState('summary')

  const navItems = [
    { id: 'summary', label: 'Summary', icon: Layout },
    { id: 'signals', label: 'Signals', icon: Radio },
    { id: 'risks', label: 'Risk', icon: Shield },
    { id: 'flows', label: 'Capital', icon: TrendingUp },
    { id: 'entities', label: 'Entities', icon: Globe },
    { id: 'context', label: 'Context', icon: AlignLeft },
  ]

  const handleNav = (id: string) => {
    setActiveId(id)
    onNavigate(id)
  }

  return (
    <div className="hidden xl:flex fixed left-0 top-14 bottom-0 w-24 flex-col items-center py-10 z-40 border-r border-white/[0.05] bg-background/50 backdrop-blur-sm">
      <div className="flex flex-col gap-8 w-full px-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNav(item.id)}
            className="group relative flex flex-col items-center gap-2"
          >
            <div className={clsx(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
              activeId === item.id 
                ? "bg-accent text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]" 
                : "bg-white/[0.03] text-text-tertiary hover:bg-white/[0.08] hover:text-white"
            )}>
              <item.icon className="w-5 h-5" strokeWidth={1.5} />
            </div>
            {/* Tooltip / Label */}
            <span className={clsx(
              "absolute left-14 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white whitespace-nowrap opacity-0 transition-all duration-200 pointer-events-none translate-x-2",
              "group-hover:opacity-100 group-hover:translate-x-0",
              activeId === item.id && "!opacity-100 !translate-x-0 left-14 bg-accent/10 border-accent/20 text-accent"
            )}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
      
      <div className="mt-auto">
         <div className="w-1 h-12 bg-white/[0.05] rounded-full mx-auto" />
      </div>
    </div>
  )
}
