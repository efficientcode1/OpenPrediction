# Resolution Policy

## Principles

1. **Source Priority** — Official sources override secondary sources
2. **Timestamp** — Use data as of `resolution_deadline` (or first available after)
3. **Conflict** — Escalate to governance; do not auto-resolve
4. **Transparency** — Publish sources, hashes, and rationale

## Source Hierarchy

| Tier | Examples | Weight |
|------|----------|--------|
| 1 | Government, central banks, official registries | Highest |
| 2 | Major wire services (Reuters, Bloomberg, AP) | High |
| 3 | Financial data providers | Medium |
| 4 | General news | Low (supporting only) |

## Conflict Resolution

When sources disagree:

1. **Log** — Record all source values and timestamps
2. **Escalate** — Trigger governance review
3. **Manual** — Resolver reviews; may fetch additional sources
4. **Publish** — Resolution report includes conflict details and decision rationale

## Data Integrity

- Hash all source documents/API responses at fetch time
- Store hashes in resolution proof
- Timestamps in UTC; include source fetch time

## Dispute Window

- Default: 24 hours after resolution submitted
- During window: challenges accepted; resolution not final
- After window: resolution final; audit log immutable

## Edge Cases

- **No data** — Extend deadline or resolve "Invalid" if market allows
- **Partial data** — Use most authoritative available source
- **Retracted data** — Use data as of deadline; note retraction in report
