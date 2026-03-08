# Resolving a Market

## Prerequisites

1. **Resolution deadline passed** — The market's `resolution_deadline` must be in the past
2. **Oracle sources available** — URLs in `resolution_source` must be fetchable

## Process

### 1. Oracle Aggregation

The framework fetches from all `oracle_sources`:

- Hashes each response for audit
- Applies source weights (official > wire > general)
- Computes consensus

### 2. Conflict Handling

If sources disagree:

- Agreement < 80% → Escalate to governance
- No auto-resolution; manual review required

### 3. Resolution Submission

```bash
npm run resolve-market -- <market-id> markets/examples/fed-rate-market.yaml
```

### 4. Resolution Report

Each resolution produces a proof:

```json
{
  "market_id": "...",
  "outcome": "Yes",
  "resolved_at": "2026-06-30T18:00:00Z",
  "sources": [
    {
      "name": "Federal Reserve",
      "value": "Yes",
      "hash": "sha256:...",
      "fetched_at": "2026-06-30T18:05:00Z"
    }
  ]
}
```

### 5. Dispute Window

After resolution, the `dispute_window` (e.g., 24 hours) allows challenges. See `docs/governance.md` for dispute resolution.
