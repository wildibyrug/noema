# NOEMA — DATABASE SCHEMA & DATA MODEL (FINAL v1)

Dokumen ini adalah **fondasi intelektual & teknis NOEMA**. Semua API, AI, UI, dan bisnis bergantung pada model ini.

**Prinsip Utama:**
> "Model harus menjelaskan realitas Web3, bukan sekadar menyimpan data."

---

## 1. CORE PHILOSOPHY
NOEMA melihat blockchain bukan sebagai kumpulan harga atau chart, melainkan sebagai **jaringan perilaku, entitas, dan niat**. Data model dibangun berbasis:
*   Entity (Siapa)
*   Behavior (Apa yang dilakukan)
*   Context (Mengapa dilakukan)
*   Trust (Keandalan informasi)

---

## 2. CORE ENTITIES OVERVIEW
Model data dibagi menjadi beberapa domain utama:
1.  **User Domain**: Pengguna platform dan preferensi mereka.
2.  **Identity Domain**: Dompet on-chain dan pengelompokan entitas.
3.  **Asset Domain**: Token, NFT, dan metrik terkait.
4.  **Transaction & Event Domain**: Data mentah on-chain.
5.  **Intelligence Domain**: Perilaku, sinyal, dan konteks berita.

---

## 3. USER DOMAIN (OFF-CHAIN)
Melihat interaksi pengguna dengan platform.
*   **user**: `id (uuid), email, auth_type (wallet/google), created_at, last_active_at`
*   **user_settings**: `user_id, alert_level, preferred_assets, preferred_entities, risk_profile`

---

## 4. WALLET & ENTITY DOMAIN
Menghubungkan alamat teknis dengan identitas perilaku.
*   **wallet**: `address (pk), chain_id, first_seen_at, last_seen_at, tx_count`
*   **entity**: `id (uuid), entity_type (fund/exchange/etc), label, confidence_score`
*   **entity_wallet**: `entity_id, wallet_address, chain_id, linkage_confidence`
*   *Catatan: Entity adalah hipotesis berbasis data clustering.*

---

## 5. ASSET DOMAIN
Daftar aset yang diawasi oleh sistem.
*   **asset**: `id, type (token/nft), chain_id, symbol, contract_address, category`
*   **asset_metrics**: `asset_id, chain_id, timestamp, price, volume, liquidity`

---

## 6. BEHAVIOR & SIGNAL ENGINE
Inti dari proposisi nilai NOEMA.
*   **onchain_event**: `id, tx_hash, chain_id, event_type (swap/mint/etc), from, to, asset_id, amount, timestamp`
*   **behavior**: `id, entity_id, asset_id, behavior_type (accumulation/rotation/etc), strength_score, chain_context`
*   **signal**: `id, signal_type, affected_chains (array), asset_id, entity_id, explanation_text, confidence_level, generated_at`

---

## 7. NEWS & MACRO CONTEXT
Memberikan "Reasoning Layer" pada pergerakan pasar.
*   **news**: `id, source, title, summary, published_at, sentiment`
*   **news_link**: `news_id, target_id (asset/entity), relevance_score`

---

## 8. TRUST & CONFIDENCE LAYER
Lapisan verifikasi untuk memastikan integritas data.
*   **trust_score**: `target_type (entity/signal), target_id, score, reason`

---

## 9. WHY THIS MODEL IS DEFENSIBLE
*   **Independence**: Tidak bergantung pada prediksi harga murni.
*   **Explainability**: Fokus pada "Mengapa" (Causality).
*   **Complexity Moat**: Sulit ditiru tanpa sejarah data perilaku jangka panjang.
*   **Scalability**: Siap untuk integrasi AI reasoning yang lebih dalam.

---

## 10. NEXT STEP
➡️ **API & Service Mapping per Page**
Model ini menjadi "Kontrak Kebenaran" (Truth Contract) bagi seluruh tim engineering. Jangan mengubah struktur core tanpa analisis dampak yang mendalam.
