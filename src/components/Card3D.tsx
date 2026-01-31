"use client"

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ReactNode, useRef, useState } from 'react'

interface Card3DProps {
  children: ReactNode
  className?: string
  intensity?: number
}

export function Card3D({ children, className = '', intensity = 10 }: Card3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`${intensity}deg`, `-${intensity}deg`])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`-${intensity}deg`, `${intensity}deg`])
  
  // Spotlight effect
  const spotlightX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%'])
  const spotlightY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseEnter = () => setHovered(true)
  const handleMouseLeave = () => {
    setHovered(false)
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
      className={`relative group ${className}`}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      {/* 3D Content Container */}
      <div 
        style={{ transform: 'translateZ(20px)' }}
        className="relative z-10"
      >
        {children}
      </div>
      
      {/* Interactive Gloss Overlay */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none z-20 overflow-hidden"
        style={{
          background: useTransform(
            [spotlightX, spotlightY],
            ([sx, sy]) => `radial-gradient(circle at ${sx} ${sy}, rgba(255, 255, 255, 0.08) 0%, transparent 60%)`
          ),
          opacity: hovered ? 1 : 0
        }}
      />

      {/* Outer Border Glow */}
      <motion.div
        className="absolute -inset-[1px] rounded-[13px] pointer-events-none z-0"
        style={{
          background: useTransform(
            [spotlightX, spotlightY],
            ([sx, sy]) => `conic-gradient(from 0deg at ${sx} ${sy}, transparent, rgba(58, 111, 247, 0.3), transparent)`
          ),
          opacity: hovered ? 1 : 0,
          filter: 'blur(1px)'
        }}
      />

      {/* Base Glass Layer */}
      <div className="absolute inset-0 bg-surface/40 backdrop-blur-md rounded-xl border border-white/5 -z-10 shadow-2xl" />
      
      {/* Shadow Depth */}
      <motion.div
        className="absolute inset-4 bg-black/40 blur-2xl rounded-xl -z-20"
        style={{
          x: useTransform(mouseXSpring, [-0.5, 0.5], [20, -20]),
          y: useTransform(mouseYSpring, [-0.5, 0.5], [20, -20]),
          opacity: hovered ? 0.6 : 0.3
        }}
      />
    </motion.div>
  )
}
