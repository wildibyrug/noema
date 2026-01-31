/**
 * NOEMA Backend API Layer
 * This simulates the server-side logic that will eventually run on Node.js/Python services.
 * It provides a structured way to handle logic before it reaches the UI.
 * 
 * Aligned with the "API & Service Breakdown" Master Blueprint.
 */

import { IntelligenceSignal, Asset, Entity, MacroContext } from '../intelligence/types';
import { MOCK_SIGNALS, MOCK_ASSETS, MOCK_ENTITIES, MOCK_MACRO } from '../intelligence/mock';
import { multichainEngine, ChainEvent } from '../intelligence/engine';

export class NoemaApiService {
  
  // Helper for chain filtering
  private static filterByChain<T extends { chain?: string; affectedChains?: string[] }>(data: T[], chainId?: string): T[] {
    if (!chainId || chainId === 'ALL') return data;
    return data.filter(item => {
      if (item.chain) return item.chain === chainId;
      if (item.affectedChains) return item.affectedChains.includes(chainId);
      return true;
    });
  }

  // 1. MARKET OVERVIEW SERVICE
  static async fetchMarketSummary(chainId?: string) {
    const assets = this.filterByChain(MOCK_ASSETS, chainId);
    return {
      topGainers: assets.slice(0, 3),
      volume24h: chainId === 'Solana' ? "$450M" : "$1.2B",
      liquidityShift: "+4.2%",
      regime: chainId === 'Solana' ? "EXPANSION" : "ACCUMULATION"
    };
  }

  // 2. ASSET INTELLIGENCE SERVICE
  static async fetchAssets(chainId?: string): Promise<Asset[]> {
    return this.filterByChain(MOCK_ASSETS, chainId);
  }

  static async fetchHotAssets(chainId?: string): Promise<Asset[]> {
    return this.filterByChain(MOCK_ASSETS, chainId).slice(0, 5);
  }

  static async fetchAssetDossier(id: string): Promise<Asset | null> {
    return MOCK_ASSETS.find(a => a.id === id || a.symbol.toUpperCase() === id.toUpperCase()) || null;
  }

  static async fetchAssetBehavior(id: string) {
    return {
       accumulation: 75,
       distribution: 12,
       rotation: 13,
       timeframe: "7D"
    };
  }

  static async fetchAssetSignals(id: string): Promise<IntelligenceSignal[]> {
    return MOCK_SIGNALS.filter(s => s.relatedAssets.includes(id.toUpperCase()));
  }

  // 3. ENTITY AGGREGATION & INTELLIGENCE SERVICE
  static async fetchEntities(chainId?: string): Promise<Entity[]> {
    // Entities are cross-chain, but we can filter by those having activity on a specific chain
    if (!chainId || chainId === 'ALL') return MOCK_ENTITIES;
    return MOCK_ENTITIES.filter(e => e.wallets.some(w => w.chain === chainId));
  }

  static async fetchTopEntities(chainId?: string): Promise<Entity[]> {
    return this.fetchEntities(chainId);
  }

  static async fetchEntityProfile(id: string): Promise<Entity | null> {
    return MOCK_ENTITIES.find(e => e.id === id || e.name.toLowerCase().includes(id.toLowerCase())) || null;
  }

  static async fetchEntityBehavior(id: string) {
    return {
      intent: "ROTATIONAL_ACCUMULATION",
      confidence: 0.92,
      intensity: [45, 65, 50, 85, 60, 95, 75, 80, 50, 70, 40, 30],
      recentActivity: "Moving from L1 to L2 ecosystems",
      timeline: [
        { event: "Liquidity Entry", date: "2h ago" },
        { event: "Asset Swap", date: "5h ago" }
      ],
      chartData: Array.from({ length: 20 }, (_, i) => ({
        time: `${i}:00`,
        accumulation: Math.floor(Math.random() * 60) + 10,
        distribution: Math.floor(Math.random() * 20) + 5,
        price: 2400 + (Math.random() * 100 - 50) + i * 10
      }))
    };
  }

  static async fetchEntitySignals(id: string): Promise<IntelligenceSignal[]> {
    return MOCK_SIGNALS.slice(0, 2);
  }

  static async fetchEntityWallets(id: string): Promise<string[]> {
    const entity = MOCK_ENTITIES.find(e => e.id === id);
    return entity ? entity.wallets.map(w => w.address) : ["0x123...abc"];
  }

  static async fetchFollowedEntities(userId: string): Promise<Entity[]> {
    return MOCK_ENTITIES.slice(0, 2);
  }

  // 4. SIGNAL & ALERT ENGINE SERVICE
  static async fetchLatestSignals(limit?: number, chainId?: string): Promise<IntelligenceSignal[]> {
    const filtered = this.filterByChain(MOCK_SIGNALS, chainId);
    return limit ? filtered.slice(0, limit) : filtered;
  }

  static async fetchSignalDetail(id: string): Promise<IntelligenceSignal | null> {
    return MOCK_SIGNALS.find(s => s.id === id) || null;
  }

  static async updateSignalSettings(settings: any) {
    console.log("Updating Signal Settings...", settings);
    return { status: "SUCCESS" };
  }

  // 5. NEWS AGGREGATION SERVICE
  static async fetchLatestNews(chainId?: string): Promise<MacroContext[]> {
    return this.filterByChain(MOCK_MACRO, chainId);
  }

  static async fetchNewsDetail(id: string): Promise<MacroContext | null> {
    return MOCK_MACRO.find(m => m.id === id) || null;
  }

  static async fetchAssetRelatedNews(assetId: string): Promise<MacroContext[]> {
    return MOCK_MACRO.slice(0, 2);
  }

  // 6. USER PREFERENCES & DASHBOARD SERVICE
  static async fetchUserWatchlist(userId: string): Promise<Asset[]> {
    return MOCK_ASSETS.slice(0, 4);
  }

  static async fetchUserDashboard(userId: string) {
    return {
      personalizedSignals: MOCK_SIGNALS.slice(0, 3),
      riskScore: 24,
      exposure: ["INFRA", "AI"],
      watchlistSummary: "Stability High"
    };
  }

  static async fetchUserProfile(userId: string) {
    return {
      id: userId,
      name: "Pro Analyst",
      tier: "PRO",
      joinedAt: "2024-01-01"
    };
  }

  static async updateUserSettings(userId: string, settings: any) {
    console.log("Updating User Settings...", userId, settings);
    return { status: "SUCCESS" };
  }

  // 7. INGESTION SIMULATION
  static async ingestOnChainEvent(event: any) {
    console.log("Ingesting On-Chain Event...", event);
    return { status: 'QUEUED', id: Math.random().toString(36).substr(2, 9) };
  }
}
