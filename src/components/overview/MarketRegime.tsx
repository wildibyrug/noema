import { TrendingUp, RefreshCw, Layers, AlertTriangle } from 'lucide-react'

type RegimeType = 'ACCUMULATION' | 'DISTRIBUTION' | 'ROTATION' | 'RISK_OFF';

interface MarketRegimeProps {
  type?: RegimeType;
}

export function MarketRegime({ type = 'ROTATION' }: MarketRegimeProps) {
  const configs = {
    ACCUMULATION: {
      label: "Accumulation",
      color: "text-emerald-400",
      borderColor: "border-emerald-500",
      icon: Layers,
      desc: "Smart money is quietly buying into fear. Volatility is contracting."
    },
    DISTRIBUTION: {
      label: "Distribution",
      color: "text-orange-400",
      borderColor: "border-orange-500",
      icon: TrendingUp,
      desc: "Prices rising on lower volume. Smart money is exiting to retail."
    },
    ROTATION: {
      label: "Capital Rotation",
      color: "text-accent",
      borderColor: "border-accent",
      icon: RefreshCw,
      desc: "Market is showing signs of rotation, with capital moving from high-beta tokens into established assets following macro uncertainty."
    },
    RISK_OFF: {
      label: "Risk-Off / Defensive",
      color: "text-red-400",
      borderColor: "border-red-500",
      icon: AlertTriangle,
      desc: "Capital fleeing to stables and BTC. High correlation across assets."
    }
  }

  const current = configs[type];
  const Icon = current.icon;

  return (
    <section className={`glass-card p-8 rounded-xl border-l-4 ${current.borderColor} mb-8 animate-fade-in`}>
      <div className="flex items-start justify-between">
        <div>
           <div className="flex items-center gap-3 mb-2">
             <span className="text-xs font-mono uppercase text-text-secondary tracking-widest">Current Market Regime</span>
             <div className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-white/5 ${current.color}`}>
                Active
             </div>
           </div>
           
           <h2 className={`text-3xl font-medium tracking-tight mb-4 flex items-center gap-3 ${current.color}`}>
             <Icon className="w-6 h-6" />
             {current.label}
           </h2>
           
           <p className="text-lg text-text-primary/90 max-w-3xl leading-relaxed">
             {current.desc}
           </p>
        </div>
      </div>
    </section>
  )
}
