import { intelligenceService } from '@/lib/intelligence/service';

export const assetService = {
  getHotAssets: (chainId?: string) => intelligenceService.getHotAssets(chainId),
  getAssetDetail: (symbol: string) => intelligenceService.getAssetBySymbol(symbol),
  getAssetBehavior: (id: string) => intelligenceService.getAssetBehavior(id),
  getAssetSignals: (id: string) => intelligenceService.getAssetSignals(id),
  getAssetNews: (id: string) => intelligenceService.getAssetNews(id),
  getAllAssets: (chainId?: string) => intelligenceService.getAssets(chainId)
};
