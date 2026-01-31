import { create } from 'zustand';

export type ChainID = 'ALL' | 'Ethereum' | 'Solana' | 'Polygon' | 'Arbitrum' | 'Optimism' | 'Base';

interface UIState {
  isSidebarOpen: boolean;
  activeModal: string | null;
  theme: 'dark' | 'light';
  selectedChain: ChainID;
  toggleSidebar: () => void;
  openModal: (name: string) => void;
  closeModal: () => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setSelectedChain: (chain: ChainID) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  activeModal: null,
  theme: 'dark',
  selectedChain: 'ALL',
  
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  openModal: (name: string) => set({ activeModal: name }),
  closeModal: () => set({ activeModal: null }),
  setTheme: (theme) => set({ theme }),
  setSelectedChain: (chain) => set({ selectedChain: chain }),
}));
