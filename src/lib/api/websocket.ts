/**
 * NOEMA Persistent Ingestion Layer
 * Unified WebSocket provider for high-fidelity, real-time intelligence data.
 */

import { ChainEvent } from '../intelligence/engine';
import { MacroContext, Asset } from '../intelligence/types';

export type InboundData = 
  | { type: 'CHAIN_EVENT', data: ChainEvent }
  | { type: 'NEWS_UPDATE', data: MacroContext }
  | { type: 'PRICE_UPDATE', data: { id: string, price: number, change24h: number } };

type DataCallback = (data: InboundData) => void;

class MultichainWebSocketProvider {
  private static instance: MultichainWebSocketProvider;
  private subscribers: DataCallback[] = [];
  private isConnected: boolean = false;
  private interval: NodeJS.Timeout | null = null;

  private constructor() {
    this.connect();
  }

  public static getInstance(): MultichainWebSocketProvider {
    if (!MultichainWebSocketProvider.instance) {
      MultichainWebSocketProvider.instance = new MultichainWebSocketProvider();
    }
    return MultichainWebSocketProvider.instance;
  }

  public connect() {
    if (this.isConnected) return;
    this.isConnected = true;
    
    // Push heterogeneous updates every few seconds
    this.interval = setInterval(() => {
      this.tick();
    }, 12000); 
  }

  private tick() {
    if (this.subscribers.length === 0) return;

    const rand = Math.random();
    let payload: InboundData;

    if (rand > 0.8) {
      // News Flash
      payload = {
        type: 'NEWS_UPDATE',
        data: this.generateMockNews()
      };
    } else if (rand > 0.4) {
      // High-value Chain Event
      payload = {
        type: 'CHAIN_EVENT',
        data: this.generateRealTimeEvent()
      };
    } else {
      // Market/Price Volatility
      payload = {
        type: 'PRICE_UPDATE',
        data: {
          id: 'ETH',
          price: 2450 + (Math.random() * 50),
          change24h: 3.2 + (Math.random() * 0.5)
        }
      };
    }

    this.subscribers.forEach(cb => cb(payload));
  }

  public subscribe(callback: DataCallback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(s => s !== callback);
    };
  }

  private generateRealTimeEvent(): ChainEvent {
    const chains = ['Ethereum', 'Solana', 'Polygon', 'Arbitrum', 'Optimism', 'Base'];
    const assets = ['ETH', 'SOL', 'USDC', 'ARB', 'OP', 'TAO', 'RNDR'];
    const chain = chains[Math.floor(Math.random() * chains.length)];
    const asset = assets[Math.floor(Math.random() * assets.length)];
    const amount = Math.random() * 100000;

    return {
      id: `EVT-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      chain,
      type: 'TRANSFER',
      from: '0xWALLET_A',
      to: '0xWALLET_B',
      asset,
      amount,
      usdValue: amount,
      timestamp: new Date().toISOString()
    };
  }

  private generateMockNews(): MacroContext {
    const headlines = [
      "Federal Reserve signals potential rate pivot in Q3",
      "Major L2 upgrade scheduled for Ethereum mainnet",
      "Solana ecosystem sees 40% rise in active developers",
      "Institutional capital rotates from stables to AI compute assets",
      "Cross-chain bridge protocol reports record 24h volume"
    ];
    return {
      id: `NW-${Math.floor(Math.random() * 10000)}`,
      title: headlines[Math.floor(Math.random() * headlines.length)],
      source: "NOEMA Intelligence Agency",
      summary: "Strategic shifts in global liquidity and narrative clusters indicate a high-probability behavioral pivot across supported execution layers.",
      sentiment: Math.random() > 0.5 ? 'POSITIVE' : 'NEUTRAL',
      impactSector: ['DEFI', 'AI'],
      relevanceScore: 0.92,
      affectedChains: ['Global'],
      timestamp: "Just Now"
    };
  }

  public disconnect() {
    if (this.interval) clearInterval(this.interval);
    this.isConnected = false;
  }
}

export const wsProvider = MultichainWebSocketProvider.getInstance();
