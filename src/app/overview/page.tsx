import { Navbar } from '@/components/home/Navbar'
import { MarketRegime } from '@/components/overview/MarketRegime'
import { CrossMarketSignals } from '@/components/overview/CrossMarketSignals'
import { CapitalAllocation } from '@/components/overview/CapitalAllocation'
import { SectorBreakdown } from '@/components/overview/SectorBreakdown'
import { StructuralRisks } from '@/components/overview/StructuralRisks'

export default function MarketOverview() {
  return (
    <main className="min-h-screen bg-background text-text-primary selection:bg-accent/20 selection:text-white pb-20">
      
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[40%] h-[40%] bg-emerald-900/10 blur-[150px] rounded-full opacity-30 mix-blend-screen"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[150px] rounded-full opacity-30 mix-blend-screen"></div>
      </div>

      <div className="relative z-10">
        <Navbar />
        
        <div className="pt-24 px-6 max-w-5xl mx-auto animate-slide-up">
           <header className="mb-8">
             <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">Market Overview</h1>
             <p className="text-text-secondary text-lg">
               Structural analysis of today&apos;s market conditions.
             </p>
           </header>
           
           <MarketRegime type="ROTATION" />
           
           <div className="grid md:grid-cols-2 gap-8 mb-8">
              <CrossMarketSignals />
              <CapitalAllocation />
           </div>

           <SectorBreakdown />
           <StructuralRisks />
        </div>
      </div>
    </main>
  )
}
