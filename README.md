# MOOL AI

MOOL AI is a modular, provider-neutral AI command platform planned for web and Android.

**Engineering status:** Repository recovery and foundation implementation are in progress. Existing product notes are being revalidated. No live AI, authentication, billing, persistent user data, or production-scale capacity is claimed until implemented and independently tested.

## Product principles

- One Universal AI Command Center with specialist modules behind it.
- Modular architecture, typed contracts, clear service boundaries, and shared components.
- Provider-neutral AI gateway; all provider credentials stay server-side.
- Security, privacy, accessibility, observability, and testing are built in from the start.
- No feature is complete based on a visual placeholder.
- Capacity claims require repeatable load tests, measured service limits, and documented infrastructure.

## Planned architecture

- `apps/web`: responsive React + TypeScript client.
- `apps/mobile`: Android packaging target, planned with Capacitor.
- `services/api`: authenticated application API.
- `services/ai-gateway`: model/provider routing boundary.
- `packages/`: shared contracts, validation, UI, and utilities.
- `database/`: versioned schema and migrations.
- `docs/`: product, architecture, security, billing, and release decisions.

## Current phase

Phase 00 — repository foundation and architecture baseline. The first implementation slice establishes the web client, quality gates, documentation, and safe configuration boundaries. Backend services and feature integrations follow in dependency order.

## Local development

Requirements: Node.js 20.19+ or 22.12+, npm 10+.

```bash
npm install
npm run dev
npm run typecheck
npm run test
npm run build
```

## Secrets

Copy `.env.example` to `.env.local` when local configuration is needed. Never commit real API keys, payment secrets, database credentials, signing keys, or private tokens. Browser-exposed environment variables are public and must never contain secrets.

## Quality gates

Changes must pass lint, type checking, unit tests, and production build. Relevant integration, browser/device, accessibility, security, and performance tests are mandatory before release. CI results and actual deployment/device checks will be reported separately.

## Founder

Subhash Yadav  
Instagram: [@iamsubhash177](https://instagram.com/iamsubhash177)  
Email: yahu9950@gmail.com
