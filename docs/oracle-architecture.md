# Oracle Architecture

## Overview

The oracle aggregates data from multiple sources to determine market outcomes. It uses weighted consensus with conflict escalation.

## Components

```
┌─────────────────────────────────────────────────────────┐
│                  Oracle Aggregator                       │
├─────────────────────────────────────────────────────────┤
│  Data Sources (adapters)                                 │
│  • Federal Reserve API                                  │
│  • Bloomberg (via proxy/feed)                           │
│  • Reuters (via proxy/feed)                             │
│  • Custom HTTP fetchers                                 │
└─────────────────────────────────────────────────────────┘
         │                    │                    │
         ▼                    ▼                    ▼
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│  Verification│      │  Weighting  │      │   Fallback  │
│  (hash, ts)  │      │  (scores)   │      │  (conflict) │
└─────────────┘      └─────────────┘      └─────────────┘
```

## Source Adapters

Each adapter implements:

- `fetch(market, deadline)` → `{ value, source, timestamp, hash }`
- Handles rate limits, timeouts
- Returns structured result or throws

## Weighting

- Sources have reliability scores (0–1)
- Consensus = weighted majority
- If weighted agreement > threshold (e.g., 0.8) → auto-resolve
- Else → escalate

## Verification

- SHA-256 hash of raw response
- Timestamp of fetch (UTC)
- Stored in resolution proof for audit

## Fallback

- **Conflict** — Governance review
- **Timeout** — Retry; if persistent, escalate
- **Source down** — Use other sources; if all down, escalate
