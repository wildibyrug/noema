"use client"

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#040507]">
      {/* Structural Glows */}
      <div className="absolute inset-0">
        <FloatingBlob 
          color="rgba(59, 130, 246, 0.15)" 
          size="80vh" 
          delay={0}
          top="-10%"
          left="-10%"
        />
        <FloatingBlob 
          color="rgba(99, 102, 241, 0.1)" 
          size="70vh" 
          delay={2}
          bottom="-10%"
          right="-5%"
        />
      </div>

      {/* Very Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  )
}

function FloatingBlob({ color, size, delay, ...props }: any) {
  return (
    <motion.div
      className="absolute rounded-full blur-[120px]"
      style={{
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        width: size,
        height: size,
        ...props
      }}
      animate={{
        scale: [1, 1.1, 0.95, 1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 10, 
        repeat: Infinity, 
        ease: 'easeInOut', 
        delay 
      }}
    />
  )
}
