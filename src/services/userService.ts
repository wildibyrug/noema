import { intelligenceService } from '@/lib/intelligence/service';

export const userService = {
  getUserDashboard: () => intelligenceService.getPersonalBrief(),
  getUserWatchlist: () => intelligenceService.getWatchlist(),
  getUserProfile: () => intelligenceService.getUserProfile(),
  updateUserSettings: (settings: any) => intelligenceService.updateUserSettings(settings),
  getUserPreferences: async () => {
    // Placeholder for real user preferences
    return {
      theme: 'dark',
      notifications: true,
      riskThreshold: 'high'
    };
  },
  getUserHistory: () => intelligenceService.getHistory()
};
