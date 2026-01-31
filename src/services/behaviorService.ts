import { NoemaApiService } from '@/lib/api/service';

export interface BehaviorDetection {
  type: 'ACCUMULATION' | 'DISTRIBUTION' | 'ROTATION' | 'STASIS';
  confidence: number;
  intensity: number;
  signals: string[];
  lastUpdated: string;
  chartData?: {
    time: string;
    accumulation: number;
    distribution: number;
    price: number;
  }[];
}

export const behaviorService = {
  detectAssetBehavior: async (symbol: string): Promise<BehaviorDetection> => {
    const rawBehavior = await NoemaApiService.fetchAssetBehavior(symbol);
    
    // Logic to translate raw data to structural behavioral detection
    // In a real app, this would involve client-side anomaly detection or calling an AI endpoint
    return {
      type: rawBehavior.distribution > rawBehavior.accumulation ? 'DISTRIBUTION' : 'ACCUMULATION',
      confidence: 0.85,
      intensity: (rawBehavior.accumulation + rawBehavior.distribution) / 2,
      signals: [
        "Concentrated exchange withdrawals detected",
        "Large-scale whale wallet inactivity",
        "Decreasing velocity in top 100 holders"
      ],
      lastUpdated: new Date().toISOString(),
      chartData: Array.from({ length: 20 }, (_, i) => ({
        time: `${i}:00`,
        accumulation: Math.floor(Math.random() * 50) + 20,
        distribution: Math.floor(Math.random() * 30) + 5,
        price: 1000 + (Math.random() * 50 - 25) + i * 2
      }))
    };
  },

  detectEntityBehavior: async (entityId: string): Promise<BehaviorDetection> => {
    const rawBehavior = await NoemaApiService.fetchEntityBehavior(entityId);
    
    return {
      type: rawBehavior.intent === 'ACCUMULATION' ? 'ACCUMULATION' : 'ROTATION',
      confidence: rawBehavior.confidence,
      intensity: 75, // Simplified intensity
      signals: [
        "Cross-chain liquidity bridge monitoring active",
        "Coordinated wallet clusters identified",
        "Structural intent shift detected in L2 primitives"
      ],
      lastUpdated: new Date().toISOString(),
      chartData: Array.from({ length: 20 }, (_, i) => ({
        time: `${i}:00`,
        accumulation: Math.floor(Math.random() * 60) + 10,
        distribution: Math.floor(Math.random() * 20) + 5,
        price: 2400 + (Math.random() * 100 - 50) + i * 10
      }))
    };
  }
};
