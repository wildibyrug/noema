# NOEMA — Frontend Repo Structure & Component Map

Dokumen ini adalah blueprint **frontend developer** untuk membangun NOEMA full-stack.
Fokus pada: **struktur repo, komponen, data flow, dan hook ke service/API**.

---

## 1. TECHNOLOGY STACK

* Framework: React + Next.js (App Router)
* Styling: TailwindCSS + Design System
* State Management: Zustand (Global & Auth)
* API: Custom Hooks + Service Layer (Singleton)
* Auth: Wallet (Web3Modal) + Google OAuth (Placeholders)
* Build & Deploy: Vercel

---

## 2. REPO STRUCTURE (Implementation)

```
/src
│
├─ /app           # Next.js App Router (Pages)
│   ├─ /asset     # Token/NFT detail
│   ├─ /dashboard # User dashboard
│   ├─ /entity    # Entity dossiers
│   ├─ /news      # Macro context
│   ├─ /signals   # Intelligence feed
│   └─ page.tsx   # Home
├─ /components    # Reusable & Feature components
│   ├─ /home
│   ├─ /dashboard
│   ├─ /asset
│   ├─ /entity
│   └─ /shared    # Base UI elements
├─ /hooks         # Custom React hooks (Data fetching, Auth)
├─ /services      # API Service Layer (Adapters)
│   ├─ userService.ts
│   ├─ assetService.ts
│   ├─ entityService.ts
│   ├─ signalService.ts
│   └─ newsService.ts
├─ /store         # Global state (Zustand)
├─ /utils        # Helpers (Formatting, Constants)
└─ /lib           # Core logic & Mock data engine
```

---

## 3. PAGE → COMPONENT MAP

### 3.1 Home Page

* **Components:** `MarketPulse`, `StructuralHeroInsight`, `InsightsFeed`, `EntitiesWatch`, `NewsStrip`
* **Hooks:** `useMarketSummary()`, `useLatestSignals()`, `useTopEntities()`, `useLatestNews()`

### 3.2 Dashboard

* **Components:** `PersonalIntelligenceBrief`, `WatchlistManager`, `PrioritySignals`, `RiskExposure`, `RelevantContext`
* **Hooks:** `useUserDashboard()`, `useWatchlist()`, `useLatestSignals()`, `useRiskExposure()`, `useLatestNews()`

### 3.3 Asset Detail

* **Components:** `AssetHeader`, `AssetVerdict`, `BehaviorAnalysis`, `RiskSignals`, `AssetTimeline`
* **Hooks:** `useAssetDetail(id)`, `useAssetBehavior(id)`, `useAssetSignals(id)`, `useAssetNews(id)`

---

## 4. STATE MANAGEMENT (Zustand)

* **AuthStore:** User session, wallet address, connection status.
* **UIStore:** Modals, navigation state, theme.
* **WatchlistStore:** Client-side persistence for tracking.

---

## 5. NEXT STEP (Engineering Backlog)

Lihat [BACKLOG.md](./BACKLOG.md) untuk detail tugas 30/60/90 hari.
