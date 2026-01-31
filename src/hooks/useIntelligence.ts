/**
 * NOEMA Intelligence Hooks
 * Standardized data fetching layer for the NOEMA Intelligence Domain.
 * Aligned with the "Frontend Integration Map" blueprint.
 */

import { useState, useEffect } from 'react';
import { Asset, Entity, IntelligenceSignal, MacroContext } from '@/lib/intelligence/types';
import { assetService } from '@/services/assetService';
import { entityService } from '@/services/entityService';
import { signalService } from '@/services/signalService';
import { newsService } from '@/services/newsService';
import { userService } from '@/services/userService';
import { behaviorService } from '@/services/behaviorService';
import { useUIStore } from '@/store/useUIStore';
import { useIntelligenceStore } from '@/store/useIntelligenceStore';
import { NoemaApiService } from '@/lib/api/service';
import { intelligenceService } from '@/lib/intelligence/service';

/**
 * Core Generic Hook for intelligence data fetching with latency monitoring.
 */
export function useIntelligence<T>(fetchFn: () => Promise<T>, dependencies: any[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [latency, setLatency] = useState<number>(0);

  useEffect(() => {
    const startTime = performance.now();
    let isMounted = true;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await fetchFn();
        if (isMounted) {
          setData(result);
          setLatency(performance.now() - startTime);
        }
      } catch (err) {
        if (isMounted) {
          setError(err as Error);
          console.error("[TELEMETRY ERROR]", err);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return { data, isLoading, error, latency };
}

// --- SPECIALIZED DATA HOOKS (REACTIVE VERSION) ---

/**
 * 1. Market Overview Services
 */
export function useMarketSummary() {
  const selectedChain = useUIStore(state => state.selectedChain);
  return useIntelligence(() => NoemaApiService.fetchMarketSummary(selectedChain).then(s => ({ 
    regime: s.regime, 
    summary: `Market is in ${s.regime.toLowerCase()} mode for the ${selectedChain === 'ALL' ? 'global' : selectedChain} ecosystem.`, 
    confidence: "92%" 
  })), [selectedChain]);
}

export function useHotAssets() {
  const assets = useIntelligenceStore(state => state.assets);
  const selectedChain = useUIStore(state => state.selectedChain);
  const filtered = assets.filter(a => selectedChain === 'ALL' || a.chain === selectedChain);
  return { data: filtered, isLoading: false };
}

export function useMarketPulse(isAlert: boolean = false) {
  const selectedChain = useUIStore(state => state.selectedChain);
  return useIntelligence(() => signalService.getMarketPulse(isAlert, selectedChain), [isAlert, selectedChain]);
}

export function useCapitalFlow() {
  const selectedChain = useUIStore(state => state.selectedChain);
  return useIntelligence(() => signalService.getCapitalFlow(selectedChain), [selectedChain]);
}

/**
 * 2. Signal Delivery Services
 */
export function useLatestSignals(limit?: number) {
  const signals = useIntelligenceStore(state => state.signals);
  const selectedChain = useUIStore(state => state.selectedChain);
  const filtered = signals
    .filter(s => selectedChain === 'ALL' || s.affectedChains.includes(selectedChain))
    .slice(0, limit || 50);
  return { data: filtered, isLoading: false };
}

export function useSignalDetail(id: string) {
  const signals = useIntelligenceStore(state => state.signals);
  const signal = signals.find(s => s.id === id);
  return { data: signal, isLoading: false };
}

/**
 * 3. Asset Intelligence Services
 */
export function useAssetDetail(id: string) {
  const assets = useIntelligenceStore(state => state.assets);
  const asset = assets.find(a => a.id === id || a.symbol === id);
  return { data: asset, isLoading: false };
}

export function useAssetBehavior(id: string) {
  return useIntelligence(() => assetService.getAssetBehavior(id), [id]);
}

export function useAssetSignals(id: string) {
  return useIntelligence(() => assetService.getAssetSignals(id), [id]);
}

export function useAssetNews(id: string) {
  return useIntelligence(() => assetService.getAssetNews(id), [id]);
}

/**
 * 4. Entity Aggregation Services
 */
export function useEntityDetail(id: string) {
  const entities = useIntelligenceStore(state => state.entities);
  const entity = entities.find(e => e.id === id);
  return { data: entity, isLoading: false };
}

export function useEntityBehavior(id: string) {
  return useIntelligence(() => entityService.getEntityBehavior(id), [id]);
}

export function useEntitySignals(id: string) {
  return useIntelligence(() => entityService.getEntitySignals(id), [id]);
}

export function useEntityWallets(id: string) {
  return useIntelligence(() => entityService.getEntityWallets(id), [id]);
}

export function useFollowedEntities() {
  return useIntelligence(() => entityService.getFollowedEntities());
}

export function useTopEntities() {
  const entities = useIntelligenceStore(state => state.entities);
  return { data: entities, isLoading: false };
}

/**
 * 5. News & Macro Context Services
 */
export function useLatestNews() {
  const news = useIntelligenceStore(state => state.news);
  return { data: news, isLoading: false };
}

export function useNewsDetail(id: string) {
  const news = useIntelligenceStore(state => state.news);
  const item = news.find(n => n.id === id);
  return { data: item, isLoading: false };
}

/**
 * 6. User Personalization Services
 */
export function useWatchlist() {
  return useIntelligence(() => userService.getUserWatchlist());
}

export function useUserDashboard() {
  return useIntelligence(() => userService.getUserDashboard());
}

export function useRiskExposure() {
  return useIntelligence(() => intelligenceService.getRiskExposure());
}

export function useUserProfile() {
  return useIntelligence(() => userService.getUserProfile());
}

export function useInsightHistory() {
  return useIntelligence(() => userService.getUserHistory());
}

export function useUserSettings() {
  const [isUpdating, setIsUpdating] = useState(false);
  const updateSettings = async (settings: any) => {
    setIsUpdating(true);
    try {
      return await userService.updateUserSettings(settings);
    } finally {
      setIsUpdating(false);
    }
  };
  return { updateSettings, isUpdating };
}

/**
 * 7. Behavior Detection Services (Advanced Market Analysis)
 */
export function useAssetBehaviorDetection(symbol: string) {
  return useIntelligence(() => behaviorService.detectAssetBehavior(symbol), [symbol]);
}

export function useEntityBehaviorDetection(id: string) {
  return useIntelligence(() => behaviorService.detectEntityBehavior(id), [id]);
}
