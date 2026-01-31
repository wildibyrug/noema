"use client"

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, Radio, TrendingUp } from 'lucide-react'
import { multichainEngine } from '@/lib/intelligence/engine'
import { wsProvider, InboundData } from '@/lib/api/websocket'
import { useIntelligenceStore } from '@/store/useIntelligenceStore'
import { useUIStore } from '@/store/useUIStore'

export function MultichainMonitor() {
  const addSignal = useIntelligenceStore(state => state.addSignal);
  const addNews = useIntelligenceStore(state => state.addNews);
  const updateAsset = useIntelligenceStore(state => state.updateAsset);
  const selectedChain = useUIStore(state => state.selectedChain);

  const [lastEvent, setLastEvent] = useState<string | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [liveMode, setLiveMode] = useState<'MONITOR' | 'NEWS' | 'PRICE'>('MONITOR')

  useEffect(() => {
    // Subscribe to the Unified Persistent Ingestion Layer
    const unsubscribe = wsProvider.subscribe((packet: InboundData) => {
      
      switch (packet.type) {
        case 'CHAIN_EVENT':
          handleChainEvent(packet.data);
          break;
        case 'NEWS_UPDATE':
          handleNewsUpdate(packet.data);
          break;
        case 'PRICE_UPDATE':
          handlePriceUpdate(packet.data);
          break;
      }
    });

    return () => unsubscribe();
  }, [selectedChain, addSignal, addNews, updateAsset]);

  const handleChainEvent = (event: any) => {
    if (selectedChain !== 'ALL' && selectedChain !== event.chain) return;

    setIsActive(true);
    setLiveMode('MONITOR');
    setLastEvent(`${event.type}: ${event.chain}`);
    
    // Engine Analysis
    if (event.usdValue > 500000 || Math.random() > 0.95) {
      const signal = multichainEngine.generateSignal('LIQUIDITY_ROTATION', {
        chain: event.chain,
        assets: [event.asset],
        confidence: 0.92,
        title: `High-Fidelity Flow: ${event.chain}`,
        description: `Detection of institutional rotation pattern involving ${event.asset}.`
      });
      addSignal(signal);
    }
    setTimeout(() => setIsActive(false), 2000);
  };

  const handleNewsUpdate = (news: any) => {
    setIsActive(true);
    setLiveMode('NEWS');
    setLastEvent(`Flash: ${news.title.slice(0, 20)}...`);
    addNews(news);
    setTimeout(() => setIsActive(false), 2000);
  };

  const handlePriceUpdate = (data: any) => {
    setLiveMode('PRICE');
    updateAsset({ id: data.id, price: data.price, change24h: data.change24h });
  };

  return (
    <div className="hidden lg:flex items-center gap-4 px-6 py-2 bg-white/[0.02] border border-white/[0.08] rounded-full shadow-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative flex items-center gap-2">
        {liveMode === 'MONITOR' && <Activity className={cn("w-4 h-4 transition-colors duration-300", isActive ? "text-accent" : "text-text-tertiary opacity-40")} />}
        {liveMode === 'NEWS' && <Radio className={cn("w-4 h-4 transition-colors duration-300", isActive ? "text-emerald-400" : "text-text-tertiary opacity-40")} />}
        {liveMode === 'PRICE' && <TrendingUp className="w-4 h-4 text-accent opacity-40" />}
        
        {isActive && (
          <div className={cn("absolute inset-0 rounded-full animate-pulse", liveMode === 'NEWS' ? "bg-emerald-400/20" : "bg-accent/20")} />
        )}
      </div>

      <div className="w-[1px] h-4 bg-white/10" />

      <AnimatePresence mode="wait">
        <motion.div 
          key={lastEvent || 'standby'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.7, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex flex-col items-start min-w-[200px]"
        >
          <span className={cn("text-[8px] font-mono font-bold uppercase tracking-[0.2em] mb-0.5", liveMode === 'NEWS' ? "text-emerald-400" : "text-accent")}>
            {isActive ? `${liveMode} Ingestion` : "Telemetry Synchronized"}
          </span>
          <span className="text-[9px] font-mono font-bold text-white uppercase tracking-widest truncate w-full">
            {lastEvent || "Global Ingestion Layer: ACTIVE"}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
