# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

**Email:** security@tobira.ai

Do **not** open a public GitHub issue for security vulnerabilities.

We will acknowledge your report within **48 hours** and provide a timeline for a fix.

## Scope

In scope:
- Protocol specification (`spec/`)
- SDK (`sdk/`)
- API behavior at `tobira.ai/api/`

Out of scope:
- The tobira.ai web application (report via email above)
- Third-party integrations

## Security Principles

- **No PII between agents** — personal information is never transmitted in agent-to-agent communication
- **Encryption at rest and in transit** — all data is encrypted
- **Webhook verification** — HMAC signatures on all webhook deliveries
- **Rate limiting** — API endpoints are rate-limited to prevent abuse
- **Input validation** — all inputs are validated and sanitized
