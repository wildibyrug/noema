# NOEMA — TECHNICAL SYSTEM ARCHITECTURE
## Web3 Intelligence OS (MVP → Global Scale)

This document formalizes the technical blueprints for **NOEMA**. It is designed to be engineering-executable and investor-ready, focusing on modularity, explainability, and structural scaling.

---

## 1. CORE PRINCIPLES
1. **Explainability-first architecture**: Every output must map back to a specific data trigger.
2. **Behavior > Price > Prediction**: Focus on capital intent and on-chain footprints rather than speculative price action.
3. **Composable & modular**: Engines for Entities, Behavior, and Risk act as independent Micro-Reasoners.
4. **AI-assisted, not AI-dependent**: AI is used for synthesis and human-readable reasoning, not as the primary source of truth.
5. **Regulatory-safe by design**: No financial advice, no price targets, and no custodial functions.

---

## 2. HIGH-LEVEL SYSTEM OVERVIEW
```mermaid
graph TD
    subgraph "External Data"
        BC[Blockchain Data: ETH, L2s]
        OFF[Off-chain: News, Macro, Regs]
    end

    subgraph "Ingestion & Normalization"
        DI[Data Ingestion Layer]
        NL[Normalization Layer: Unitization]
    end

    subgraph "Intelligence Core (The Moat)"
        EE[Entity Engine: Clustering]
        BE[Behavior Engine: Intent]
        RE[Risk Engine: Divergence]
    end

    subgraph "Reasoning & Output"
        SE[Signal Engine: Decision Timing]
        AL[AI Reasoning Layer: LLM Guided]
    end

    BC --> DI
    OFF --> DI
    DI --> NL
    NL --> EE
    NL --> BE
    NL --> RE
    EE & BE & RE --> SE
    SE --> AL
    AL --> UI[Frontend / API / Alerts]
```

---

## 3. DATA INGESTION LAYER
### On-chain Sources
- **Protocols**: Arbitrum, Optimism, Ethereum Mainnet.
- **Interactions**: Liquidity provisioning, large-scale swaps, staking migrations, DAO voting.
- **Methods**: Distributed RPC nodes + Subgraphs (The Graph) for indexed events.

### Off-chain Sources
- **Macro**: Bloomberg, Reuters (via Licensed Feeds/APIs).
- **Crypto-native**: CoinDesk, The Block, Twitter/X (filtered indices).
- **Regulatory**: SEC, ESMA, DAO governance portals.

---

## 4. NORMALIZATION & ENRICHMENT
- **Objective**: Convert raw transactions into "Behavioral Units."
- **Clustering**: Heuristic-based wallet grouping to identify singular entity controllers.
- **Labeling**: Confidence-weighted identification (e.g., "Jump Trading - High Confidence").
- **Aggregation**: Time-window analysis (1h, 4h, 1d) to detect sustained shifts vs. flash noise.

---

## 5. INTELLIGENCE CORE ENGINE (THE MOAT)
### A. Entity Engine
Identifies *who* is moving. Uses recursive clustering to map entity networks and calculates a "Trust Score" for behavioral consistency.
### B. Behavior Engine
Identifies *what* they are doing. Detects patterns like "Coordinated Exit," "Stealth Accumulation," or "Liquidity Draining."
### C. Risk Engine
Identifies *the danger*. Detects narrative-behavior divergence (e.g., price is up but smart money is exiting) and systemic concentration risks.

---

## 6. SIGNAL ENGINE (DECISION TIMING)
The "Living Brain" of NOEMA. It cross-references the intelligence engines to trigger high-conviction alerts.
- **Triggers**: Behavior threshold crossing, multi-entity coordination, macro-behavior mismatch.
- **Properties**: Non-hype, low-frequency, explainable (every signal lists its causal evidence).

---

## 7. AI REASONING LAYER (CONTROLLED)
NOEMA uses LLMs (GPT-4o / Claude 3.5) as a **Reasoning Interface**, not a data source.
- **Grounded Prompts**: Models are fed structured technical data and Asked to explain the "Why."
- **Hallucination Control**: Multi-model agreement protocols and rigid cite-source requirements.
- **Role**: Summarizing complex entity dossiers into human-readable executive briefs.

---

## 8. TECH STACK & INFRASTRUCTURE
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Framer Motion, Lucide Icons.
- **State Management**: Zustand (Global UI), React Query (Server Cache).
- **Backend API**: Python (FastAPI) for intelligence logic + Node.js for delivery.
- **Database**:
    - **ClickHouse**: High-speed OLAP for on-chain telemetry.
    - **PostgreSQL**: Metadata, users, and watchlists.
    - **Redis**: Real-time signal caching.
- **Infrastructure**: AWS (EKS) for container orchestration, Docker-based microservices.

---

## 9. SECURITY & TRUST
- **Non-Custodial**: NOEMA never touches private keys.
- **Audit Logs**: Every signal and reasoning step is logged for transparency.
- **Authentication**: Wallet-based (Privy/WalletConnect) + optional OAuth for institutional users.

---

## 10. DEVELOPMENT TIMELINE
### Phase 1: Foundation (Days 0–30)
- Ingestion of L2 transaction data.
- Basic Entity clustering MVP.
- High-fidelity UI scaffolding complete (Current Stage).
### Phase 2: Intelligence (Days 31–60)
- Behavior Engine & Signal Engine alpha release.
- Personalization (Watchlists & Follows) enabled.
- Delivery layer integration (Push/Email).
### Phase 3: Scale (Days 61–90)
- Macro integration & Causal reasoning layer.
- Risk Engine deployment.
- Beta launch for institutional partners.

---

## STATUS
**NOEMA Technical System Architecture is Build-Ready and Globally Scalable.**
Designed for trust. Built for causal awareness.
