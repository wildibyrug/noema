import { create } from 'zustand';
import { Asset, Entity } from '@/lib/intelligence/types';

interface UserState {
  watchlist: {
    assets: string[]; // Symbols
    entities: string[]; // IDs
  };
  followedEntities: string[]; // IDs
  addToWatchlist: (type: 'asset' | 'entity', id: string) => void;
  removeFromWatchlist: (type: 'asset' | 'entity', id: string) => void;
  isWatching: (type: 'asset' | 'entity', id: string) => boolean;
}

export const useUserStore = create<UserState>((set, get) => ({
  watchlist: {
    assets: ['ETH', 'SOL'],
    entities: ['jump-trading', 'wintermute'],
  },
  followedEntities: ['jump-trading', 'wintermute'],

  addToWatchlist: (type, id) => set((state) => ({
    watchlist: {
      ...state.watchlist,
      [type === 'asset' ? 'assets' : 'entities']: [...state.watchlist[type === 'asset' ? 'assets' : 'entities'], id]
    }
  })),

  removeFromWatchlist: (type, id) => set((state) => ({
    watchlist: {
      ...state.watchlist,
      [type === 'asset' ? 'assets' : 'entities']: state.watchlist[type === 'asset' ? 'assets' : 'entities'].filter(i => i !== id)
    }
  })),

  isWatching: (type, id) => {
    const list = get().watchlist[type === 'asset' ? 'assets' : 'entities'];
    return list.includes(id);
  }
}));
