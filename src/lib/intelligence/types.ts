/**
 * NOEMA — Intelligence Domain Types
 * Derived from DATABASE_MODEL.md
 */

export type Sector = 'DEFI' | 'AI' | 'INFRA' | 'L2' | 'MEME' | 'DEX' | 'STABLES';
export type ConfidenceLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type BehaviorType = 'ACCUMULATION' | 'DISTRIBUTION' | 'ROTATION' | 'DORMANCY' | 'COORDINATED';
export type EntityType = 'VC_FUND' | 'MARKET_MAKER' | 'WHALE_CLUSTER' | 'PROTOCOL_TREASURY' | 'EXCHANGE' | 'UNKNOWN';

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  type: 'TOKEN' | 'NFT';
  chain: string;
  contract: string;
  sector: Sector;
  confidence: number;
  price?: number;
  change24h?: number;
}

export interface Entity {
  id: string;
  address?: string; // Leading wallet address if known
  name: string;
  type: EntityType;
  confidence: number;
  tags: string[];
  wallets: { address: string; chain: string }[];
  metrics?: {
    totalValue: number;
    activityScore: number;
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  };
}

export interface BehaviorEvent {
  id: string;
  entityId: string;
  assetId: string;
  type: BehaviorType;
  strength: number; // 0-100
  timeWindow: string; // e.g., "12h", "7d"
  description: string;
}

export interface IntelligenceSignal {
  id: string;
  type: string;
  severity: ConfidenceLevel;
  confidence: number; // Percentage 0-100
  title: string;
  summary: string;
  explanation: string[];
  timestamp: string;
  relatedAssets: string[]; // Symbol IDs
  relatedEntities: string[]; // Entity IDs
  affectedChains: string[]; // Chain IDs/Names
  metadata?: Record<string, any>;
}

export interface MacroContext {
  id: string;
  title: string;
  source: string;
  summary: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  impactSector: Sector[];
  relevanceScore?: number;
  affectedChains: string[];
  timestamp: string;
}
