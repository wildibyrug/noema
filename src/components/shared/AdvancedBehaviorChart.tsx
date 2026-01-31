"use client"

import { useMemo } from 'react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts'

interface ChartData {
  time: string;
  accumulation: number;
  distribution: number;
  price: number;
}

export function AdvancedBehaviorChart({ data }: { data?: ChartData[] }) {
  // Mock data if none provided
  const chartData = useMemo(() => {
    if (data) return data;
    
    return Array.from({ length: 20 }, (_, i) => ({
      time: `${i}:00`,
      accumulation: Math.floor(Math.random() * 50) + 20,
      distribution: Math.floor(Math.random() * 40) + 10,
      price: 150 + (Math.random() * 10 - 5) + (i * 0.5)
    }));
  }, [data]);

  return (
    <div className="w-full glass-card p-8 rounded-[2.5rem] border border-white/[0.05] bg-white/[0.01]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-display font-bold text-white tracking-tight">Structural Behavior Map</h3>
          <p className="text-[10px] text-text-tertiary font-bold uppercase tracking-widest mt-1">Real-time Accumulation vs Distribution</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">Accumulation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">Distribution</span>
          </div>
        </div>
      </div>

      <div className="h-[300px] w-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%" minHeight={300} minWidth={100}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorDist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="rgba(255,255,255,0.2)" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tick={{ fill: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.2)" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tick={{ fill: 'rgba(255,255,255,0.4)', fontWeight: 'bold' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0a0a0a', 
                border: '1px solid rgba(255,255,255,0.1)', 
                borderRadius: '16px', 
                fontSize: '10px', 
                fontWeight: 'bold', 
                textTransform: 'uppercase', 
                color: '#fff' 
              }}
              itemStyle={{ color: '#fff' }}
            />
            <Area 
              type="monotone" 
              dataKey="accumulation" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorAcc)" 
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="distribution" 
              stroke="#ef4444" 
              fillOpacity={1} 
              fill="url(#colorDist)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
