import { intelligenceService } from '@/lib/intelligence/service';

export const entityService = {
  getEntityDetail: (id: string) => intelligenceService.getEntityById(id),
  getEntityBehavior: (id: string) => intelligenceService.getEntityBehavior(id),
  getEntitySignals: (id: string) => intelligenceService.getEntitySignals(id),
  getEntityWallets: (id: string) => intelligenceService.getEntityWallets(id),
  getFollowedEntities: () => intelligenceService.getFollowedEntities(),
  getTopEntities: (chainId?: string) => intelligenceService.getTopEntities(chainId)
};
