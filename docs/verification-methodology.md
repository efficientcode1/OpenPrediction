# Verification Methodology

## Purpose

This document describes how OpenPrediction verifies market outcomes and maintains auditability for Polymarket verified status.

## Verification Steps

### 1. Pre-Resolution

- Confirm `resolution_deadline` has passed
- Identify required data sources from market definition
- Prepare fetch requests with timestamps

### 2. Data Collection

- Fetch from all `oracle_sources`
- Record: raw response, HTTP status, fetch timestamp
- Compute SHA-256 hash of each response

### 3. Aggregation

- Apply source weights
- Compute consensus outcome
- If conflict: halt; escalate to governance

### 4. Resolution Submission

- Submit outcome to Polymarket
- Attach resolution proof (sources, hashes, timestamps)

### 5. Post-Resolution

- Publish resolution report
- Store in audit log
- Open dispute window

## Resolution Report Format

```json
{
  "market_id": "...",
  "outcome": "Yes",
  "resolved_at": "2026-06-30T18:00:00Z",
  "sources": [
    {
      "name": "Federal Reserve",
      "url": "https://...",
      "value": "Yes",
      "hash": "sha256:...",
      "fetched_at": "2026-06-30T18:05:00Z"
    }
  ],
  "conflict_resolution": null
}
```

## Audit Trail

- Every resolution report stored with unique ID
- Linked to market_id, resolver, timestamp
- Retrievable for disputes and compliance
