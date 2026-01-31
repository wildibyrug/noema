import { NoemaApiService } from '../api/service';
import { Asset, Entity, IntelligenceSignal, MacroContext } from './types';

/**
 * NOEMA Intelligence Service
 * The primary data bridge between the UI and the Backend/Engine.
 * Implements the Singleton pattern for consistent state and high-fidelity data orchestration.
 * 
 * Aligned with the "Frontend Integration Map".
 */
class IntelligenceService {
  private static instance: IntelligenceService;

  private constructor() {}

  public static getInstance(): IntelligenceService {
    if (!IntelligenceService.instance) {
      IntelligenceService.instance = new IntelligenceService();
    }
    return IntelligenceService.instance;
  }

  // --- MARKET OVERVIEW SERVICE ---
  async getMarketSummary(chainId?: string) {
    return NoemaApiService.fetchMarketSummary(chainId);
  }

  async getMarketPulse(isAlert: boolean, chainId?: string): Promise<{ regime: string, summary: string, confidence: string }> {
    const summary = await NoemaApiService.fetchMarketSummary(chainId);
    return {
      regime: isAlert ? "Extreme Stress" : summary.regime,
      summary: isAlert 
        ? "Market structure is under significant pressure driven by coordinated treasury exits." 
        : `Structural shift detected: Capital is rotating from large-caps into decentralized compute layers within the ${chainId || 'global'} ecosystem.`,
      confidence: "92.4%"
    };
  }

  async getCapitalFlow(chainId?: string) {
    return [
      { name: "Institutional Clusters", value: 45, type: 'inflow' },
      { name: "Protocol Treasuries", value: -12, type: 'outflow' },
      { name: "Legacy Retail", value: -30, type: 'outflow' },
      { name: "Market Makers", value: 15, type: 'inflow' }
    ];
  }

  // --- ASSET INTELLIGENCE SERVICE ---
  async getAssets(chainId?: string): Promise<Asset[]> {
    return NoemaApiService.fetchAssets(chainId);
  }

  async getHotAssets(chainId?: string): Promise<Asset[]> {
    return NoemaApiService.fetchHotAssets(chainId);
  }

  async getAssetBySymbol(symbol: string): Promise<Asset | undefined> {
    return await NoemaApiService.fetchAssetDossier(symbol) || undefined;
  }

  async getAssetBehavior(id: string) {
    return NoemaApiService.fetchAssetBehavior(id);
  }

  async getAssetSignals(id: string): Promise<IntelligenceSignal[]> {
    return NoemaApiService.fetchAssetSignals(id);
  }

  // --- ENTITY AGGREGATION SERVICE ---
  async getEntities(chainId?: string): Promise<Entity[]> {
    return NoemaApiService.fetchEntities(chainId);
  }

  async getTopEntities(chainId?: string): Promise<Entity[]> {
    return NoemaApiService.fetchTopEntities(chainId);
  }

  async getEntityById(id: string): Promise<Entity | undefined> {
    return await NoemaApiService.fetchEntityProfile(id) || undefined;
  }

  async getEntityBehavior(id: string) {
    return NoemaApiService.fetchEntityBehavior(id);
  }

  async getEntitySignals(id: string): Promise<IntelligenceSignal[]> {
    return NoemaApiService.fetchEntitySignals(id);
  }

  async getEntityWallets(id: string): Promise<string[]> {
    return NoemaApiService.fetchEntityWallets(id);
  }

  async getFollowedEntities(): Promise<Entity[]> {
    return NoemaApiService.fetchFollowedEntities("default_user");
  }

  // --- SIGNAL DELIVERY SERVICE ---
  async getSignals(limit?: number, chainId?: string): Promise<IntelligenceSignal[]> {
    return NoemaApiService.fetchLatestSignals(limit, chainId);
  }

  async getSignalById(id: string): Promise<IntelligenceSignal | undefined> {
    return await NoemaApiService.fetchSignalDetail(id) || undefined;
  }

  async updateSettings(settings: any) {
    return NoemaApiService.updateSignalSettings(settings);
  }

  // --- NEWS AGGREGATION SERVICE ---
  async getMacroContext(chainId?: string): Promise<MacroContext[]> {
    return NoemaApiService.fetchLatestNews(chainId);
  }

  async getNewsDetail(id: string) {
    return NoemaApiService.fetchNewsDetail(id);
  }

  async getAssetNews(assetId: string): Promise<MacroContext[]> {
    return NoemaApiService.fetchAssetRelatedNews(assetId);
  }

  // --- USER PREFERENCES SERVICE ---
  async getPersonalBrief(): Promise<{ headline: string, regime: string, risk: string, trust: number }> {
    const dashboard = await NoemaApiService.fetchUserDashboard("default_user");
    return {
      headline: "Quiet accumulation continues. Two entities you follow reduced exposure on L2 primitives.",
      regime: "Systemic Stability / Low Volatility",
      risk: dashboard.watchlistSummary,
      trust: 96
    };
  }

  async getWatchlist(): Promise<{ assets: Asset[], entities: Entity[] }> {
    const assets = await NoemaApiService.fetchUserWatchlist("default_user");
    const entities = await NoemaApiService.fetchTopEntities();
    return {
      assets: assets,
      entities: entities.slice(0, 3)
    };
  }

  async getUserProfile() {
    return NoemaApiService.fetchUserProfile("default_user");
  }

  async updateUserSettings(settings: any) {
    return NoemaApiService.updateUserSettings("default_user", settings);
  }

  async getRiskExposure(): Promise<{ label: string, level: 'HIGH' | 'MODERATE' | 'CALM', statement: string }[]> {
    return [
      {
        label: "Concentration Risk",
        level: "HIGH",
        statement: "Your watchlist allocation is 72% concentrated in 'AI Compute' primitives."
      },
      {
        label: "Narrative Overlap",
        level: "MODERATE",
        statement: "High behavior correlation (0.85) detected between followed entities."
      },
      {
        label: "Regulatory Exposure",
        level: "CALM",
        statement: "No immediate structural policy threats detected."
      }
    ];
  }

  async getHistory() {
    return [
      { type: 'AI REASONING', action: "Expanded 'Sequencer Revenue' causal graph", time: "2h ago", status: 'POSITIVE' },
      { type: 'SIGNAL DISMISSAL', action: "Ignored 'Social Volume Spike' alert on ETH", time: "5h ago", status: 'NEUTRAL' },
      { type: 'TRUST CALIBRATION', action: "Increased trust rating for Zora Strategic Cluster", time: "Yesterday", status: 'WARNING' }
    ];
  }
}

export const intelligenceService = IntelligenceService.getInstance();
