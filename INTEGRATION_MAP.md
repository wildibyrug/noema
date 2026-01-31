# NOEMA — Frontend Integration Map (Blueprint)

This document maps the **API & Service Breakdown** to the actual **Frontend Project Structure**. It serves as a guide for developers to connect UI components to their respective data sources and services.

---

## 1. HOME PAGE (`/`)
**Objective**: Aggregated market overview and trending intelligence.

| UI Component | Data Hook | API Endpoint | Service |
| :--- | :--- | :--- | :--- |
| `GlobalMarketState` | `useMarketSummary()` | `GET /api/market-summary` | Market Overview |
| `StructuralHeroInsight` | `useLatestSignals(1)` | `GET /api/signals/latest` | Signal Delivery |
| `CapitalFlow` | `useMarketFlows()` | `GET /api/market-summary` | Market Overview |
| `EntitiesWatch` | `useTopEntities()` | `GET /api/entities/top` | Entity Aggregation |
| `NewsStrip` | `useLatestNews()` | `GET /api/news/latest` | News Aggregation |
| `InsightsFeed` | `useLatestSignals(5)` | `GET /api/signals/latest` | Signal Delivery |

---

## 2. DASHBOARD PAGE (`/dashboard`)
**Objective**: Personalized watchlist, followed entities, and priority signals.

| UI Component | Data Hook | API Endpoint | Service |
| :--- | :--- | :--- | :--- |
| `PersonalIntelligenceBrief`| `useUserDashboard()` | `GET /api/user/dashboard` | User Preferences |
| `WatchlistManager` | `useWatchlist()` | `GET /api/user/watchlist` | User Preferences |
| `PrioritySignals` | `useLatestSignals()` | `GET /api/signals/latest` | Signal Delivery |
| `RiskExposure` | `useUserDashboard()` | `GET /api/user/dashboard` | Activity Tracking |
| `RelevantContext` | `useLatestNews()` | `GET /api/news/latest` | News Aggregation |
| `InsightHistory` | `useUserActivity()` | `GET /api/user/dashboard` | Activity Tracking |

---

## 3. TOKEN / NFT PAGE (`/asset/[id]`)
**Objective**: Deep dive into specific asset behavior and signals.

| UI Component | Data Hook | API Endpoint | Service |
| :--- | :--- | :--- | :--- |
| `AssetHeader` | `useAssetDetail(id)` | `GET /api/asset/{id}` | Asset Intelligence |
| `BehaviorMetrics` | `useAssetBehavior(id)`| `GET /api/asset/{id}/behavior` | Behavior Analysis |
| `SignalHistory` | `useAssetSignals(id)` | `GET /api/asset/{id}/signals` | Signal Engine |
| `RelatedNews` | `useAssetNews(id)` | `GET /api/asset/{id}/related-news`| News Aggregation |

---

## 4. ENTITY PAGE (`/entity/[id]`)
**Objective**: Behavioral profile and intent analysis of a specific entity.

| UI Component | Data Hook | API Endpoint | Service |
| :--- | :--- | :--- | :--- |
| `EntityHeader` | `useEntityDetail(id)` | `GET /api/entity/{id}` | Entity Aggregation |
| `CapitalFlowBehavior` | `useEntityBehavior(id)`| `GET /api/entity/{id}/behavior` | Behavior Analysis |
| `CoordinationSignals` | `useEntitySignals(id)` | `GET /api/entity/{id}/signals` | Signal Engine |
| `BehavioralTimeline` | `useEntityBehavior(id)`| `GET /api/entity/{id}/behavior` | Behavior Analysis |

---

## 5. SIGNAL ENGINE PAGE (`/signals`)
**Objective**: Full telemetry feed and explainable intelligence triggers.

| UI Component | Data Hook | API Endpoint | Service |
| :--- | :--- | :--- | :--- |
| `SignalHero` | `useLatestSignals()` | `GET /api/signals` | Signal Engine |
| `SignalFeed` | `useFilteredSignals()`| `GET /api/signals` | Signal Engine |
| `SignalExplainability` | `useSignalDetail(id)` | `GET /api/signal/{id}` | AI Explainability |
| `SignalSettingsPanel` | `useUserSettings()` | `POST /api/signals/settings` | User Preferences |

---

## 6. NEWS ENGINE PAGE (`/news`)
**Objective**: Causal reasoning and macro-to-asset linking.

| UI Component | Data Hook | API Endpoint | Service |
| :--- | :--- | :--- | :--- |
| `MacroInsight` | `useLatestNews()` | `GET /api/news` | News Aggregation |
| `CausalTimeline` | `useNewsDetail(id)` | `GET /api/news/{id}` | Asset & Entity Linking |
| `NewsReasoningEngine` | `useNewsDetail(id)` | `GET /api/news/{id}` | Signal Engine |

---

## TECHNICAL IMPLEMENTATION PATTERN

### 1. Unified Service Layer (`src/lib/api/service.ts`)
All API calls are centralized here using a singleton pattern.
```typescript
class NoemaApiService {
  async fetchMarketSummary() { ... }
  async fetchAssetDetail(id: string) { ... }
  async fetchEntityDetail(id: string) { ... }
  // etc.
}
```

### 2. Orchestration Layer (`src/lib/intelligence/service.ts`)
Coordinates data processing and secondary intelligence logic.
```typescript
class IntelligenceService {
  private api = new NoemaApiService();
  async getSignals() { ... }
  async getDeepInsights() { ... }
  // etc.
}
```

### 3. React Hooks (`src/hooks/useIntelligence.ts`)
Standardized consumption of intelligence services.
```typescript
export function useLatestSignals(limit?: number) {
  // uses swr or react-query for caching
}
```

---

## STATUS: MAPPING COMPLETE
This map is now the official blueprint for connecting the NOEMA UI to the Intelligence Backend.
