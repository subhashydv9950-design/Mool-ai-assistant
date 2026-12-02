# MOOL AI — Ordered File-by-File Build Plan

## Rules

1. Inspect existing paths and dependencies before every edit.
2. Keep files cohesive; do not split code into tiny files without a reason.
3. Put domain logic on the server, never trust client-provided identity, price, credit balance or permissions.
4. Add a test alongside each meaningful behavior.
5. A phase is complete only when its acceptance checks pass in CI and the relevant runtime environment.
6. Keep secrets out of Git; use environment templates containing names only.

## Phase 00 — foundation (current)

| Order | Path | Responsibility |
|---:|---|---|
| 00.01 | README.md | Project scope, commands, security rules |
| 00.02 | package.json | Reproducible scripts and dependencies |
| 00.03 | tsconfig*.json | Strict TypeScript boundaries |
| 00.04 | vite.config.ts | Web build and test configuration |
| 00.05 | eslint.config.js | Static quality rules |
| 00.06 | index.html | Accessible app entry metadata |
| 00.07 | src/main.tsx | React bootstrap |
| 00.08 | src/app/App.tsx | Initial command-center shell |
| 00.09 | src/styles/global.css | Responsive design foundation |
| 00.10 | src/test/setup.ts and App.test.tsx | Test setup and initial behavior tests |
| 00.11 | .env.example / .gitignore | Safe configuration and repository hygiene |
| 00.12 | .github/workflows/ci.yml | Automated quality gates |
| 00.13 | docs/* | Architecture, feature catalogue, plan and quality policies |

## Phase 01 — contracts and design system
- packages/contracts: shared request/response schemas, error envelope, pagination, IDs.
- packages/design-tokens: color, spacing, typography, elevation and motion tokens.
- packages/ui: accessible buttons, fields, dialogs, navigation, feedback and layout primitives.
- apps/web/src/app: route registry, layouts, error boundary and not-found behavior.
- Tests: schema contract tests, component accessibility tests, responsive visual snapshots.

## Phase 02 — backend/API foundation
- services/api: Fastify bootstrap, configuration validation, health/readiness endpoints, request IDs, structured logs, CORS, security headers, rate limits and OpenAPI.
- services/api/src/plugins: database, auth, tenant context, validation and error handling.
- services/api/src/modules: module registration with isolated route/service/schema boundaries.
- Tests: API integration, invalid config, unauthorized requests, request limits, graceful shutdown.

## Phase 03 — persistence and tenant security
- database/schema: users, workspaces, memberships, sessions mapping, conversations, messages, files, jobs, plans, credit ledger, subscriptions, payment events and audit events.
- database/migrations: forward-only migrations with rollback/recovery procedure.
- database/policies: tenant row-level security and least-privilege roles.
- Tests: cross-tenant access denial, transaction integrity, migration on clean and populated database.

## Phase 04 — identity and account
- authentication module: provider adapters, login callbacks, OTP verification, email verification, recovery, session rotation and logout.
- profile/settings module: preferences, language, privacy, active sessions and account export/deletion.
- Tests: replay, brute-force, session fixation, expired token and recovery abuse.

## Phase 05 — AI gateway and command center
- AI gateway: provider interface, capability registry, adapter contract, policy, timeout, retry, circuit breaker, usage normalization and observability.
- command-center module: intent envelope, planner, tool registry, approval gates and safe execution.
- chat module: conversations, messages, streaming, cancellation, history and context limits.
- Tests: provider contract tests, simulated outages, prompt injection, duplicate requests and credit reservation idempotency.

## Phase 06 — research, files and multimodal
- research service with source records and citation validation.
- document pipeline with quarantine, MIME sniffing, size limits, malware scan, OCR and extraction jobs.
- media service for image/audio/video provider adapters and async job state.
- Tests: malformed files, SSRF, untrusted content, timeout, cancellation and job replay.

## Phase 07 — product modules
Deliver learning, writing, voice, image/video/audio, developer studio, builders, business/social, data, productivity, finance, travel/shopping and informational health as isolated modules. Each requires server contracts, permissions, UI, usage metering, observability and tests.

## Phase 08 — agents, marketplace and automation
Add scoped tools, approval policies, schedule/trigger engine, durable execution, dead-letter recovery, integration registry and marketplace moderation.

## Phase 09 — billing and operations
Add plans, daily/monthly credit grants, append-only ledger, UPI gateway adapter, webhook signature validation, idempotency, refunds/reconciliation, admin audit and support tooling.

## Phase 10 — Android and production readiness
Capacitor packaging, native permission review, secure deep links, offline-safe states, device matrix, accessibility audit, penetration testing, backup restore drills, staged rollouts, load/soak/spike tests and production runbooks.

## Phase 00 acceptance criteria
- Strict TypeScript checks pass.
- ESLint passes.
- Unit tests pass.
- Production build succeeds.
- UI works at narrow mobile and desktop widths with keyboard focus and reduced-motion support.
- No live backend or scale claims are made.
