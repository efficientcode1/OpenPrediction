# Contributing to OpenPrediction

Thank you for your interest in contributing. This document outlines our development standards.

## Development Setup

```bash
git clone <repo-url>
cd openprediction-polymarket-framework
npm install
npm run build
npm run test
```

## Code Standards

- **TypeScript** — Strict mode enabled; no `any` without justification
- **Testing** — Minimum 85% coverage; all new code must include tests
- **Linting** — Run `npm run lint` before committing
- **Commits** — Conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`

## Pull Request Process

1. Create a feature branch from `main`
2. Implement changes with tests
3. Ensure `npm run lint` and `npm run test` pass
4. Submit PR with clear description
5. Address review feedback

## Market Creation Contributions

When contributing market templates or examples:

- Follow `markets/schemas/market.schema.json`
- Include `resolution_source`, `resolution_criteria`, `oracle_sources`
- Ensure outcomes are binary or clearly categorical

## Security

Report vulnerabilities privately via SECURITY.md instructions. Do not open public issues for security flaws.
