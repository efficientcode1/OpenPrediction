# Governance Model

## Roles

| Role | Responsibility |
|------|-----------------|
| **Market Creator** | Submits market definitions; provides resolution criteria |
| **Reviewer** | Validates clarity, verifiability, non-manipulability |
| **Resolver** | Executes resolution using oracle data; publishes proof |
| **Auditor** | Reviews resolution reports; handles disputes |

## Market Approval Flow

```
1. Creator submits market (YAML)
        ↓
2. Automated validation (schema, clarity, verifiability)
        ↓
3. Governance review (manual if flagged)
        ↓
4. Approval → Publish to Polymarket
        ↓
5. Active trading until resolution_deadline
```

## Resolution Flow

```
1. resolution_deadline reached
        ↓
2. Oracle aggregator fetches sources
        ↓
3. Consensus or conflict?
   - Consensus → Resolve automatically
   - Conflict → Escalate to governance
        ↓
4. Resolver submits outcome to Polymarket
        ↓
5. dispute_window (e.g., 24h) for challenges
        ↓
6. Final resolution; audit log published
```

## Dispute Resolution

1. **Challenge** — Any party may challenge within `dispute_window`
2. **Evidence** — Challenger provides alternative sources/interpretation
3. **Review** — Auditor evaluates; may request manual verification
4. **Decision** — Uphold or overturn; log decision with rationale

## Proposal Types

- **Market approval** — Approve/reject new market
- **Rule change** — Update resolution policy, thresholds
- **Oracle source** — Add/remove/weight data sources
- **Parameter change** — dispute_window, quorum, etc.

## Quorum and Voting

- Default quorum: 2/3 of active reviewers
- Voting period: 48 hours for parameter changes
- Emergency override: Single auditor for time-sensitive resolutions
