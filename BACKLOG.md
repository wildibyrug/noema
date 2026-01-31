# NOEMA — Engineering Backlog 30/60/90 Hari (MULTICHAIN)

Dokumen ini adalah **update backlog 30/60/90 hari** NOEMA setelah mengadopsi **multichain** (Ethereum, Polygon, Solana, Arbitrum, Optimism, Avalanche, dan chain populer lain).

---

## PHASE 0–30 HARI — FOUNDATION & CORE MULTICHAIN INFRA

**Tujuan:** Setup repos, environment, core API, dan data pipeline multichain minimal

### Backend Tasks

* [ ] Modular ingestion pipeline untuk setiap chain (adapter per chain)
* [ ] Core DB schema & migrations: tambahkan `chain_id` di wallet, asset, event, entity
* [x] User Service (auth, profile, preferences) tetap sama - *Service Layer Complete*
* [x] Wallet & Entity Services: cross-chain mapping - *Cross-chain Model & Types Integrated*
* [x] Asset Service: metadata token/NFT lintas chain - *Multichain Mock Assets Integrated*
* [ ] Raw on-chain ingestion pipeline untuk Ethereum + L2 + chain awal lain
* [ ] Logging & monitoring multi-chain

### Frontend Tasks

* [x] Update global state untuk mendukung multiple chains - *Zustand Multi-Chain Store Integrated*
* [x] Home Page skeleton: menampilkan aggregate multichain data - *Hooks Updated to Handle Chain Context*
* [x] Dashboard skeleton: mendukung watchlist & signals lintas chain - *Unified Dashboard Integrated*
* [x] Chain selector component - *Integrated in Global Navbar*

### QA / Testing

* [ ] Unit tests untuk chain adapters
* [ ] Integration tests untuk DB & API per chain
* [ ] Smoke tests frontend halaman multichain

**Output:** Minimal multichain stack, dummy data lintas chain, pages render dengan mock API

---

## PHASE 31–60 HARI — MULTICHAIN INTELLIGENCE & SIGNALS V1

**Tujuan:** NOEMA mulai membaca perilaku lintas chain & mengeluarkan signal

### Backend Tasks

* [ ] Behavior Service multichain (accumulation, distribution, rotation, dormancy)
* [ ] Signal Engine v1 multichain (thresholds, confidence scoring per chain + aggregate)
* [ ] News ingestion & linking ke asset/entity lintas chain
* [ ] API endpoints untuk assets, entities, signals, news multichain
* [ ] Performance tuning & caching per chain

### Frontend Tasks

* [x] Home Page: live market + trending assets + top entities lintas chain
* [x] Dashboard: watchlist, signals, followed entities lintas chain
* [x] Asset / NFT Page: behavior charts, related signals & news per chain - *Professional Multi-Chain Detail View Integrated*
* [x] Entity Page: profile, wallets, behavior timeline, signals lintas chain - *Cross-Chain Behavior Map Integrated*
* [x] Signals Page: list, filters, detail modal, user alert settings per chain - *Confidence Thresholds & Network Filters Integrated*
* [x] News Page: list, detail modal, tagging lintas chain - *Macro News Context Integrated*
* [x] Chain selector & aggregate view implemented

### QA / Testing

* [ ] Backend behavior & signal accuracy per chain
* [ ] Frontend integration dengan API lintas chain
* [ ] User feedback early multi-chain usability

**Output:** NOEMA MVP multichain functional, basic intelligence & signals live, early users bisa interaksi dengan data lintas chain

---

## PHASE 61–90 HARI — UX POLISH, RELIABILITY & PUBLIC LAUNCH MULTICHAIN

**Tujuan:** Produk stabil, profesional, siap digunakan early adopters / closed alpha

### Backend Tasks

* [ ] Automasi full data pipeline multichain + retries
* [ ] AI Explainability Layer (causal linking lintas chain)
* [ ] Trust & confidence scoring lintas chain
* [ ] Performance tuning: DB indexing, caching, API optimization per chain

### Frontend Tasks

* [x] UX polish: transitions, error handling, micro-interactions - *Hyperspeed Animations & Transition Optimization Complete*
* [ ] Dashboard personalization: user preferences, alerts, watchlists lintas chain
* [ ] Responsive design, cross-browser testing
* [ ] Integrasi Trust/Confidence layer data lintas chain
* [ ] Global notification system untuk alerts/signals per chain

### QA / Testing

* [ ] Full E2E testing: user flows lintas chain, alerts, watchlists
* [ ] Security testing: auth, wallet, API rate limiting per chain
* [ ] Stress testing high-volume chains
* [ ] Closed alpha launch: 20–50 curated users, feedback lintas chain

**Output:** NOEMA MVP multichain stabil, polished, user-trusted, siap early adoption / monetisasi

---

## KEY PRINCIPLES

* No feature creep: fokus pada intelligence & trust
* Iterate fast, test early: minimal working intelligence layer lintas chain → improve
* Professional engineering: CI/CD, testing, monitoring built-in sejak awal
* Data-first: semua fitur harus punya data/insight sebagai dasar
* Scalable: siap menambahkan chain baru tanpa rekayasa ulang

---

**Next Step:**
Setelah backlog multichain ini, tim dapat mulai **daily build & sprint planning** untuk **membuat NOEMA full-stack multichain profesional**.
Fokus berikutnya adalah **Backend Data Ingestion Layer** untuk menggantikan mock intelligence dengan data on-chain real-time.
