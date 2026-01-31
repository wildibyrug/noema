import { create } from 'zustand';
import { IntelligenceSignal, Asset, Entity, MacroContext } from '@/lib/intelligence/types';
import { MOCK_SIGNALS, MOCK_ASSETS, MOCK_ENTITIES, MOCK_MACRO } from '@/lib/intelligence/mock';

interface IntelligenceState {
  signals: IntelligenceSignal[];
  news: MacroContext[];
  assets: Asset[];
  entities: Entity[];
  
  // Update Actions
  addSignal: (signal: IntelligenceSignal) => void;
  addNews: (news: MacroContext) => void;
  updateAsset: (asset: Partial<Asset> & { id: string }) => void;
  updateEntity: (entity: Partial<Entity> & { id: string }) => void;
  
  // Bulk setters
  setSignals: (signals: IntelligenceSignal[]) => void;
  setNews: (news: MacroContext[]) => void;
}

export const useIntelligenceStore = create<IntelligenceState>((set) => ({
  signals: MOCK_SIGNALS,
  news: MOCK_MACRO,
  assets: MOCK_ASSETS,
  entities: MOCK_ENTITIES,
  
  addSignal: (signal) => set((state) => ({ 
    signals: [signal, ...state.signals].slice(0, 50) 
  })),
  
  addNews: (item) => set((state) => ({ 
    news: [item, ...state.news].slice(0, 30) 
  })),
  
  updateAsset: (update) => set((state) => ({
    assets: state.assets.map(a => a.id === update.id ? { ...a, ...update } : a)
  })),
  
  updateEntity: (update) => set((state) => ({
    entities: state.entities.map(e => e.id === update.id ? { ...e, ...update } : e)
  })),
  
  setSignals: (signals) => set({ signals }),
  setNews: (news) => set({ news }),
}));
