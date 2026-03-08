# Security Model

## Threat Analysis

| Threat | Mitigation |
|--------|-------------|
| API key compromise | Env vars; never commit; rotate regularly |
| Private key theft | HSM or secure vault; minimal permissions |
| Malformed market injection | Schema validation; input sanitization |
| Oracle manipulation | Multi-source; conflict escalation |
| Wash trading | Monitoring; anomaly detection; alerts |
| Rate limit abuse | Throttling; backoff; circuit breaker |
| Dependency vulnerabilities | `npm audit`; Dependabot; pin versions |

## Key Management

- **API keys** — `POLYMARKET_API_KEY`, `POLYMARKET_SECRET`, `POLYMARKET_PASSPHRASE`
- **Wallet** — `PRIVATE_KEY` or KMS integration; never log
- **Secrets** — No defaults; fail fast if missing in production

## Input Validation

- All market YAML validated against `market.schema.json`
- String length limits; no script injection
- Outcome count limits (e.g., max 10)

## Smart Contract Safety

- Read-only by default; write only for resolution
- Verify contract addresses against known Polymarket deployments
- Use Polygon mainnet (137); no testnet in production

## Rate Limiting

- Market creation: 10/hour per creator
- Resolution: 50/hour per resolver
- API calls: Respect Polymarket rate limits

## Audit Logging

- All create, resolve, dispute actions logged
- Logs include: actor, action, timestamp, market_id
- Immutable append-only; no deletion
