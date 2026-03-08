# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |

## Reporting a Vulnerability

**Do not** open public GitHub issues for security vulnerabilities.

Instead:

1. Email security concerns to the maintainers (see repository contacts)
2. Include: description, steps to reproduce, impact assessment
3. Allow 90 days for response before public disclosure

## Security Practices

- **API Keys** — Never commit credentials; use environment variables
- **Private Keys** — Store in secure key management (e.g., AWS KMS, HashiCorp Vault)
- **Input Validation** — All market definitions validated against schema
- **Rate Limiting** — Applied to market creation and resolution endpoints
- **Dependencies** — Run `npm audit` regularly; address high/critical findings

## Threat Model

See [docs/security-model.md](docs/security-model.md) for detailed threat analysis and mitigations.
