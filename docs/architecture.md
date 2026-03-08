# Architecture

## High-Level Design

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         OpenPrediction Framework                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐  │
│  │ Market Engine│  │    Oracle     │  │  Monitoring  │  │ Governance  │  │
│  │              │  │  Aggregator  │  │              │  │             │  │
│  │ • Create     │  │ • Sources    │  │ • Liquidity  │  │ • Proposals │  │
│  │ • Validate   │  │ • Weighting  │  │ • Anomaly    │  │ • Voting    │  │
│  │ • Resolve    │  │ • Conflict   │  │ • Alerts     │  │ • Disputes  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬──────┘  │
│         │                 │                 │                 │         │
│         └─────────────────┼─────────────────┼─────────────────┘         │
│                           │                 │                           │
│                    ┌──────▼─────────────────▼──────┐                    │
│                    │         Integrations           │                    │
│                    │  • Polymarket Gamma API        │                    │
│                    │  • CLOB (orders)               │                    │
│                    │  • Polygon Subgraph            │                    │
│                    └───────────────────────────────┘                    │
└─────────────────────────────────────────────────────────────────────────┘
```

## Module Responsibilities

### Market Engine (`src/market-engine/`)

- **createMarket.ts** — Parse YAML, validate schema, submit to Polymarket
- **validateMarket.ts** — Clarity, verifiability, non-manipulability checks
- **resolveMarket.ts** — Fetch oracle data, determine outcome, submit resolution
- **marketLifecycle.ts** — State machine: draft → pending → active → resolved

### Oracle (`src/oracle/`)

- **oracleAggregator.ts** — Combine sources with weighting; output consensus
- **dataSources.ts** — Adapters for Fed, Bloomberg, Reuters, etc.
- **verification.ts** — Hash storage, timestamp verification
- **fallbackMechanisms.ts** — Escalation when sources conflict

### Monitoring (`src/monitoring/`)

- **liquidityMonitor.ts** — Track depth, spread, volume
- **manipulationDetection.ts** — Wash trading, spoofing patterns
- **anomalyDetection.ts** — Price deviation from expected distribution
- **alerts.ts** — Notify on threshold breaches

### Integrations (`src/integrations/`)

- **polymarketAPI.ts** — Gamma API (markets, events), CLOB client
- **polygonClient.ts** — RPC, contract reads
- **subgraph.ts** — On-chain order/trade queries

### Governance (`src/governance/`)

- **proposalSystem.ts** — Create, list, execute proposals
- **voting.ts** — Vote tallying, quorum
- **disputeResolution.ts** — Escalation, manual override

## Data Models

### Market Definition (YAML)

- `title`, `description`, `outcomes`
- `resolution_source`, `resolution_criteria`, `oracle_sources`
- `resolution_deadline`, `dispute_window`, `creator_metadata`

### Resolution Proof

- `market_id`, `outcome`, `timestamp`
- `sources_used`, `source_hashes`, `conflict_resolution`

## Deployment

- **Local/CI** — Node.js scripts, config from `config/*.json`
- **Production** — Same binaries; env vars for keys, endpoints
- **Monitoring** — Prometheus metrics, Grafana dashboards
