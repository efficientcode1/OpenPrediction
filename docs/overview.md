# OpenPrediction Overview

## Mission

OpenPrediction provides a transparent, verifiable framework for creating and resolving prediction markets on Polymarket. The goal is to demonstrate institutional-grade practices that qualify for **verified market creator status**.

## Core Principles

1. **Transparency** — Every market has documented resolution criteria and source provenance
2. **Verifiability** — Outcomes resolvable from publicly accessible data
3. **Non-manipulability** — Creators cannot influence outcomes
4. **Auditability** — Full logs, hashes, and resolution reports

## Key Components

| Component | Responsibility |
|-----------|----------------|
| Market Engine | Create, validate, resolve markets; enforce lifecycle |
| Oracle System | Aggregate multi-source data; handle conflicts |
| Monitoring | Detect manipulation, liquidity anomalies, price aberrations |
| Governance | Approve markets, resolve disputes, update rules |
| Integrations | Polymarket Gamma API, CLOB, Polygon subgraph |

## Data Flow

```
Market YAML → Validation → Governance Review → Polymarket API
                                                      ↓
Resolution Sources → Oracle Aggregator → Resolve → Polymarket
                                                      ↓
Monitoring ← Liquidity/Order Data ← Subgraph/API
```

## Target Users

- Teams applying for Polymarket verified status
- Market creators requiring structured workflows
- Operators needing oracle and resolution tooling
- Auditors verifying market integrity
