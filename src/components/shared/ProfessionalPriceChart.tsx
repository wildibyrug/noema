"use client"

import { useEffect, useRef } from 'react'
import { createChart, ColorType, IChartApi, AreaSeries } from 'lightweight-charts'

interface PriceData {
  time: string;
  value: number;
}

export function ProfessionalPriceChart({ data }: { data?: PriceData[] }) {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)

  useEffect(() => {
    if (!chartContainerRef.current) return

    const handleResize = () => {
      chartRef.current?.applyOptions({ width: chartContainerRef.current!.clientWidth })
    }

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: 'rgba(255, 255, 255, 0.4)',
      },
      grid: {
        vertLines: { color: 'rgba(255, 255, 255, 0.03)' },
        horzLines: { color: 'rgba(255, 255, 255, 0.03)' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
      timeScale: {
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
    })
    
    chartRef.current = chart

    const areaSeries = chart.addSeries(AreaSeries, {
      lineColor: '#3b82f6',
      topColor: 'rgba(59, 130, 246, 0.2)',
      bottomColor: 'rgba(59, 130, 246, 0.0)',
      lineWidth: 2,
    })

    const chartData = data || Array.from({ length: 50 }, (_, i) => {
      const date = new Date(2024, 0, i + 1);
      return {
        time: date.toISOString().split('T')[0],
        value: 150 + Math.random() * 20 + i * 2,
      };
    })

    areaSeries.setData(chartData)
    chart.timeScale().fitContent()

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.remove()
    }
  }, [data])

  return (
    <div className="w-full glass-card p-8 rounded-[2.5rem] border border-white/[0.05] bg-white/[0.01] overflow-hidden transition-all duration-200">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-display font-bold text-white tracking-tight">Market Execution Feed</h3>
          <p className="text-[10px] text-text-tertiary font-bold uppercase tracking-widest mt-1">High-Precision Price Action</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Live Feed</span>
        </div>
      </div>
      <div ref={chartContainerRef} className="w-full" />
    </div>
  )
}
