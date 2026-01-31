/**
 * NOEMA Personalization Layer
 * Manages user watchlist, alert thresholds, and personalized intelligence weighting.
 */

export interface UserPreferences {
  watchlist: {
    assets: string[];
    entities: string[];
  };
  alertThreshold: number; // 0-100 Confidence
  focusedSectors: string[];
}

export class PreferencesManager {
  private prefs: UserPreferences = {
    watchlist: {
       assets: ['ETH', 'ARB', 'TAO'],
       entities: ['jump-trading', 'wintermute']
    },
    alertThreshold: 85,
    focusedSectors: ['DEFI', 'AI']
  };

  /**
   * Adds an asset or entity to the user's focus list.
   * Step 8: Watchlist System.
   */
  trackTarget(type: 'ASSET' | 'ENTITY', id: string) {
    if (type === 'ASSET') {
      this.prefs.watchlist.assets.push(id);
    } else {
      this.prefs.watchlist.entities.push(id);
    }
    console.log(`[PREFS] Tracking new target: ${id}`);
    // Logic: Persist to 'user_preferences' in PostgreSQL
  }

  /**
   * Filters signals based on user focus.
   * Step 8: Usage-based ranking.
   */
  filterSignals(signals: any[]) {
    return signals.filter(s => 
      s.relatedAssets.some((a: string) => this.prefs.watchlist.assets.includes(a)) ||
      s.relatedEntities.some((e: string) => this.prefs.watchlist.entities.includes(e))
    );
  }

  getPreferences(): UserPreferences {
    return this.prefs;
  }
}

export const prefsManager = new PreferencesManager();
