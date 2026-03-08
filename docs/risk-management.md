# Risk Management

## Market Risks

| Risk | Mitigation |
|------|------------|
| Ambiguous resolution | Strict validation; clarity checks |
| Creator manipulation | Non-manipulability validation |
| Source unavailability | Multi-source; fallback escalation |
| Data staleness | Timestamp verification; deadline enforcement |

## Operational Risks

| Risk | Mitigation |
|------|------------|
| Key compromise | Rotation; minimal scope; monitoring |
| Oracle error | Multi-source; conflict escalation; manual override |
| Monitoring blind spots | Multiple detectors; alert redundancy |

## Financial Risks

| Risk | Mitigation |
|------|------------|
| Liquidity manipulation | Liquidity monitor; anomaly alerts |
| Wash trading | Pattern detection; volume analysis |
| Price manipulation | Deviation detection; threshold alerts |

## Disclosure

- Markets may resolve "Invalid" if data unavailable or contested
- Dispute window allows challenges; resolution not final until closed
- Historical accuracy of oracle sources not guaranteed; use at own risk

## Escalation Path

1. Automated detection (monitoring)
2. Alert to operator
3. Manual review
4. Governance vote if needed
5. External audit for severe incidents
