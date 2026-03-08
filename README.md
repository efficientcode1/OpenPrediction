# OpenPrediction: Transparent, Verifiable Market Creation Framework for Polymarket

[![CI](https://github.com/openprediction/polymarket-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/openprediction/polymarket-framework/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A **production-grade open-source framework** for creating, managing, verifying, and resolving prediction markets on Polymarket. Built for teams seeking **verified market creator status**.

## Purpose

OpenPrediction provides institutional-grade infrastructure for:

- **Market Creation** — Structured, validated market definitions with clear resolution criteria
- **Oracle Resolution** — Multi-source verification with conflict resolution
- **Market Integrity** — Real-time monitoring for manipulation and anomalies
- **Governance** — Transparent approval workflows and dispute resolution
- **Compliance** — Full audit trails, provenance, and resolution reports

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Market Engine  │────▶│  Oracle System   │────▶│  Polymarket API │
│  (Create/Valid) │     │  (Multi-Source)  │     │  (Gamma/CLOB)   │
└─────────────────┘     └──────────────────┘     └─────────────────┘
         │                        │                        │
         ▼                        ▼                        ▼
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Governance    │     │    Monitoring    │     │   Subgraph       │
│   (Proposals)   │     │  (Anomalies)     │     │   (On-chain)    │
└─────────────────┘     └──────────────────┘     └─────────────────┘
```

See [docs/architecture.md](docs/architecture.md) for full details.

## Quick Start

### Prerequisites

- Node.js 20+
- Polymarket API credentials (for market creation)

### Installation

```bash
npm install
npm run build
```

### Create a Market

```bash
npm run create-market -- markets/examples/us-election-market.yaml
```

### Resolve a Market

```bash
npm run resolve-market -- <market-id>
```

### Monitor Markets

```bash
npm run monitor-markets
```

## Repository Structure

| Directory | Purpose |
|-----------|---------|
| `docs/` | Architecture, governance, resolution policy, security |
| `markets/` | Templates, examples, JSON schemas |
| `src/` | Core engine, oracle, monitoring, integrations |
| `scripts/` | CLI tools for deploy, create, resolve, monitor |
| `config/` | Environment-specific configuration |
| `tests/` | Unit, integration, oracle tests |
| `dashboards/` | Grafana monitoring configs |

## Governance Model

- **Market Creator** — Submits markets for review
- **Reviewer** — Validates market quality and resolution criteria
- **Resolver** — Executes resolution using oracle data
- **Auditor** — Reviews resolution reports and disputes

See [docs/governance.md](docs/governance.md).

## Security

- API keys stored via environment variables
- Input validation on all market definitions
- Rate limiting on creation endpoints
- See [SECURITY.md](SECURITY.md) for vulnerability reporting

## License

MIT — see [LICENSE](LICENSE).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines.
