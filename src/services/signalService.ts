import { intelligenceService } from '@/lib/intelligence/service';

export const signalService = {
  getLatestSignals: (limit?: number, chainId?: string) => intelligenceService.getSignals(limit, chainId),
  getDeepInsights: (chainId?: string) => intelligenceService.getSignals(undefined, chainId),
  getSignalDetail: async (id: string) => {
    const signals = await intelligenceService.getSignals();
    return signals.find(s => s.id === id) || null;
  },
  getMarketPulse: (isAlert: boolean = false, chainId?: string) => intelligenceService.getMarketPulse(isAlert, chainId),
  getCapitalFlow: (chainId?: string) => intelligenceService.getCapitalFlow(chainId)
};
