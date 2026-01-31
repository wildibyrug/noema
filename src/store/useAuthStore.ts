import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  address?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isConnecting: boolean;
  walletAddress: string | null;
  login: (method: 'wallet' | 'google') => Promise<void>;
  logout: () => void;
  setWalletAddress: (address: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isConnecting: false,
  walletAddress: null,
  
  login: async (method) => {
    set({ isConnecting: true });
    // Simulate API/Wallet delay (reduced for snappier experience)
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (method === 'wallet') {
      const mockAddress = "0x7a8...492b";
      set({ 
        user: { id: '1', name: 'Web3 User', email: '', address: mockAddress },
        isAuthenticated: true,
        walletAddress: mockAddress,
        isConnecting: false 
      });
    } else {
      set({ 
        user: { id: '2', name: 'John Doe', email: 'john@example.com' },
        isAuthenticated: true,
        isConnecting: false 
      });
    }
  },
  
  logout: () => set({ user: null, isAuthenticated: false, walletAddress: null }),
  setWalletAddress: (address) => set({ walletAddress: address }),
}));
