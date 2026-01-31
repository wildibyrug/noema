import { Asset, Entity, IntelligenceSignal, MacroContext, BehaviorEvent } from './types';

export const MOCK_ASSETS: Asset[] = [
  { id: 'eth', symbol: 'ETH', name: 'Ethereum', type: 'TOKEN', chain: 'Ethereum', contract: '0x...', sector: 'INFRA', confidence: 96.8 },
  { id: 'sol', symbol: 'SOL', name: 'Solana', type: 'TOKEN', chain: 'Solana', contract: '1111...', sector: 'INFRA', confidence: 94.2 },
  { id: 'matic', symbol: 'MATIC', name: 'Polygon', type: 'TOKEN', chain: 'Polygon', contract: '0x...', sector: 'L2', confidence: 88.5 },
  { id: 'arb', symbol: 'ARB', name: 'Arbitrum', type: 'TOKEN', chain: 'Arbitrum', contract: '0x...', sector: 'L2', confidence: 92.4 },
  { id: 'link', symbol: 'LINK', name: 'Chainlink', type: 'TOKEN', chain: 'Ethereum', contract: '0x...', sector: 'INFRA', confidence: 89.1 },
  { id: 'op', symbol: 'OP', name: 'Optimism', type: 'TOKEN', chain: 'Optimism', contract: '0x...', sector: 'L2', confidence: 91.5 },
  { id: 'ldo', symbol: 'LDO', name: 'Lido DAO', type: 'TOKEN', chain: 'Ethereum', contract: '0x...', sector: 'DEFI', confidence: 84.7 },
];

export const MOCK_ENTITIES: Entity[] = [
  { 
    id: 'jump-trading', 
    name: 'Jump Trading Cluster', 
    type: 'MARKET_MAKER', 
    confidence: 94, 
    tags: ['Institutional', 'Aggressive', 'Market Maker'],
    address: '0x7a...492b',
    wallets: [
      { address: '0x7a...492b', chain: 'Ethereum' },
      { address: '5fR...3zK', chain: 'Solana' },
      { address: '0x7a...492b', chain: 'Arbitrum' }
    ],
    metrics: { totalValue: 450000000, activityScore: 92, riskLevel: 'LOW' }
  },
  { 
    id: 'wintermute', 
    name: 'Wintermute Cluster', 
    type: 'MARKET_MAKER', 
    confidence: 88, 
    tags: ['DeFi Native', 'Liquid', 'MM'],
    address: '0x1c...91a2',
    wallets: [
      { address: '0x1c...91a2', chain: 'Ethereum' },
      { address: '9xW...mK1', chain: 'Solana' },
      { address: '0x1c...91a2', chain: 'Polygon' }
    ],
    metrics: { totalValue: 280000000, activityScore: 88, riskLevel: 'LOW' }
  },
  { 
    id: 'whale-alpha', 
    name: 'Zora Strategic Cluster', 
    type: 'WHALE_CLUSTER', 
    confidence: 82, 
    tags: ['NFT Specialist', 'Accumulator'],
    address: '0x82...229b',
    wallets: [
      { address: '0x82...229b', chain: 'Ethereum' },
      { address: '0x82...229b', chain: 'Base' }
    ],
    metrics: { totalValue: 12000000, activityScore: 65, riskLevel: 'MEDIUM' }
  }
];

export const MOCK_SIGNALS: IntelligenceSignal[] = [
  {
    id: 'sig-001',
    type: 'Behavior Shift',
    severity: 'HIGH',
    confidence: 94,
    title: 'Coordinated Entity Rotation Detected',
    summary: 'Three coordinated institutional entities reduced exposure within a 12h window across Ethereum and Solana. Historical pattern suggests short-term downside risk.',
    explanation: [
      'Identified top 500 wallets ranked by historical activity volume.',
      'Detected simultaneous liquidation on ETH-based DEXs and SOL-based CLOBs.',
      'Institutions are shifting capital into stale liquidity pools, indicating a "wait and see" approach.'
    ],
    timestamp: '24m ago',
    relatedAssets: ['ETH', 'SOL'],
    relatedEntities: ['jump-trading', 'wintermute'],
    affectedChains: ['Ethereum', 'Solana']
  },
  {
    id: 'sig-002',
    type: 'Liquidity Alert',
    severity: 'CRITICAL',
    confidence: 88,
    title: 'Deep Bridge Liquidity Evacuation',
    summary: 'Tier-1 Market Makers are de-risking across major L2 bridges (Arbitrum, Optimism). Probability of structural drawdown has exceeded 85.4%.',
    explanation: [
      'Tracked aggregate USDT/USDC outflows from major L2 bridge contracts.',
      'Verified destination wallets as known MM withdrawal addresses.',
      'Outflow magnitude > 2 std dev from 30-day mean implies institutional de-risking.'
    ],
    timestamp: '2h ago',
    relatedAssets: ['USDT', 'USDC', 'ARB', 'OP'],
    relatedEntities: ['wintermute'],
    affectedChains: ['Arbitrum', 'Optimism', 'Ethereum']
  }
];

export const MOCK_MACRO: MacroContext[] = [
  {
    id: 'macro-001',
    title: 'SEC Approves New Tokenization Framework',
    source: 'Bloomberg Intelligence',
    summary: 'A new regulatory anchor for RWA protocols. Expect increased capital inflow to infrastructure primitives across all regulated jurisdictions.',
    sentiment: 'POSITIVE',
    impactSector: ['INFRA', 'DEFI'],
    relevanceScore: 92,
    affectedChains: ['Ethereum', 'Polygon'],
    timestamp: '4h ago'
  },
  {
    id: 'macro-002',
    title: 'Solana Saga 2 Impact on Network Metrics',
    source: 'CoinDesk',
    summary: 'High pre-order volume for Saga 2 is driving unexpected retention in Solana dApps. Institutional awareness of the SOL ecosystem is at an ATH.',
    sentiment: 'POSITIVE',
    impactSector: ['INFRA'],
    relevanceScore: 85,
    affectedChains: ['Solana'],
    timestamp: '1d ago'
  }
];
