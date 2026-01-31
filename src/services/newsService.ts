import { intelligenceService } from '@/lib/intelligence/service';

export const newsService = {
  getLatestNews: (chainId?: string) => intelligenceService.getMacroContext(chainId),
  getNewsDetail: (id: string) => intelligenceService.getNewsDetail(id)
};
