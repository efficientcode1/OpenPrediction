# Grafana Dashboards

Place Grafana dashboard JSON exports here for:

- **Market metrics** — Markets created, resolved, active count
- **Oracle health** — Source fetch success/failure, latency
- **Monitoring alerts** — Liquidity, manipulation, anomaly counts
- **API usage** — Polymarket API call rates

## Prometheus Metrics (to implement)

```
openprediction_markets_created_total
openprediction_markets_resolved_total
openprediction_oracle_fetch_duration_seconds
openprediction_oracle_source_success_total
openprediction_alerts_total{type="liquidity|manipulation|anomaly"}
```

## Setup

1. Configure Prometheus to scrape the OpenPrediction metrics endpoint
2. Import dashboard JSON from this folder into Grafana
3. Configure alerting rules for critical thresholds
