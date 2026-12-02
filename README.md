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
npm run check
npm test
npm run build
npm run mobile:prepare\n\n# Start the local API foundation (provider remains unconfigured until env is set)\nnpm run api:start

# Generate the native Android project once
npm run android:add

# After web changes, sync and open Android Studio
npm run android:sync
npm run android:open

A local static preview can be started with any static file server (for example, `npx serve .`). A development server script will be added when frontend build tooling is selected.
```

## API foundation\n\nThe first server-side API slice is in `server/api.mjs`. It exposes `GET /health`, `GET /v1/models`, and `POST /v1/chat/completions`. It uses server-only `AI_PROVIDER_BASE_URL`, `AI_PROVIDER_API_KEY`, and `AI_PROVIDER_MODEL` settings. With no provider configured, chat deliberately returns `503 provider_not_configured`; it does not generate placeholder answers. The API has initial origin, request-size, message-validation, per-IP rate-limit, timeout, and sanitized-error controls. It supports server-side Auto, Quick, Balanced, Deep and Code model mappings; only configured modes are listed, and unavailable modes do not silently fall back. Vision remains unavailable until image input is implemented. Authentication, durable quotas, streaming, deployment, and production hardening are not implemented yet.\n\n## Secrets

Copy `.env.example` to `.env.local` when local configuration is needed. Never commit real API keys, payment secrets, database credentials, signing keys, or private tokens. Browser-exposed environment variables are public and must never contain secrets.

## Quality gates

Changes must pass lint, type checking, unit tests, and production build. Relevant integration, browser/device, accessibility, security, and performance tests are mandatory before release. CI results and actual deployment/device checks will be reported separately.

## Founder

Subhash Yadav  
Instagram: [@iamsubhash177](https://instagram.com/iamsubhash177)  
Email: yahu9950@gmail.com


## Chat-first interface

The web entry screen is intentionally chat-first and minimal: a clear conversation area, one composer, a visible MOOL mode selector, lightweight navigation, and a small set of discovery shortcuts. The interface uses neutral dark surfaces and restrained accent colors rather than a dashboard full of competing cards.

## MOOL model modes

The first user-facing modes are MOOL Auto, MOOL Quick, MOOL Balanced, MOOL Deep Reasoning, MOOL Code, and MOOL Vision. Their routing intent and the rules for selecting exact provider model versions are documented in [docs/MODEL_CATALOG.md](./docs/MODEL_CATALOG.md).

These modes are currently interface selections only. No provider API is connected, and the app does not yet return generated AI answers. Exact provider API model identifiers must be verified against official provider documentation and configured server-side before a model is marked available.


## Current chat interface slice

The default screen is a chat-first workspace with a responsive sidebar, message composer, task-mode selector, suggested prompts, and a recent-chat list. Recent prompts can be restored, searched by title, and deleted in the same browser using local storage. This is local browser storage only; it is not account sync or encrypted cloud history. Avoid storing sensitive information in this prototype.

The composer currently records the user's prompt and clearly states that the live AI backend is not connected. It must not be represented as a working AI chat until the server-side gateway and provider adapters are implemented.

## Static quality checks

The repository includes a GitHub Actions workflow at `.github/workflows/static-quality.yml` that checks JavaScript syntax and verifies HTML IDs, in-page links, required interface elements, and CSS brace balance. Run locally with:

```bash
node --check app.js
node scripts/check-static.mjs
```


## Product planning documents

The maintained product scope and delivery plan live in:

- [Final Master Feature Catalogue](docs/MASTER-FEATURE-CATALOGUE.md) — all 24 capability categories and acceptance rules.
- [Architecture Baseline](docs/ARCHITECTURE.md) — current repository reality, target services and security boundaries.
- [20-Part Development Roadmap](docs/DEVELOPMENT-ROADMAP.md) — implementation sequence, modules, dependencies and acceptance criteria.
- [Current Engineering Status](docs/CURRENT-STATUS.md) — implemented, partial, unimplemented and unverified work.
- [Android and Web Navigation Specification](docs/ANDROID-NAVIGATION-SPEC.md) — one-step Back behavior and native Home/Recent Apps expectations.

These documents are the scope baseline. A UI placeholder is not a completed feature; see the Definition of Done in the catalogue.
