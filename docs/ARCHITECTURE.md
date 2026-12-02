# MOOL AI — Architecture Baseline
Version: 1.0
Last updated: 2026-12-02
Status: Initial architecture decision; implementation is incremental.

## 1. Current repository reality
The deployed entry point is currently a static web application:
- index.html — page structure and accessible controls.
- styles.css — visual system and responsive layout.
- app.js — browser interactions and localStorage chat history.
- favicon.svg — site icon.
- scripts/check-static.mjs — static source integrity checks.
- tests/ — Node.js repository contract tests.
- .github/workflows/ — CI quality gates.
- docs/ — product scope and engineering decisions.

The current site does not contain a production API, database, AI provider gateway, authentication service, cloud file storage or native Android project. Those are future implementation targets, not existing capabilities.

## 2. Architecture principles
1. Preserve the working web entry point while introducing tested boundaries.
2. Prefer incremental migration over a risky all-at-once rewrite.
3. Keep provider credentials and payment secrets on trusted server infrastructure only.
4. Validate every request at the server boundary; never trust client-supplied user IDs, roles, credits or file metadata.
5. Use explicit contracts between web, API, AI gateway, storage and integrations.
6. Keep each module independently testable.
7. Require user approval for external publishing, repository writes, payments and destructive operations.
8. Make feature status visible and truthful.

## 3. Target logical architecture
```text
MOOL AI
├── Client applications
│   ├── Web client
│   └── Android app (Capacitor target)
├── Application API
│   ├── Authentication and sessions
│   ├── Chat and conversation service
│   ├── Projects and workspace service
│   ├── Files and documents service
│   ├── Credits and billing service
│   └── Admin and audit service
├── Intelligence layer
│   ├── Provider-neutral AI gateway
│   ├── Model capability registry and routing
│   ├── Tool and integration registry
│   ├── Research and retrieval services
│   └── Agent and workflow runner
├── Data layer
│   ├── PostgreSQL (system of record)
│   ├── pgvector (scoped retrieval, if needed)
│   ├── Redis (cache and coordination)
│   ├── Job queue
│   └── Private object storage
└── Operations
    ├── CI/CD and release
    ├── Logs, metrics and alerts
    ├── Backups and restore
    └── Security and privacy controls
```

This is a logical target, not a claim that these services currently exist.

## 4. Technology direction
- Existing frontend: vanilla HTML, CSS and JavaScript until a migration decision is justified.
- Candidate future web stack: React + TypeScript + Vite.
- Candidate Android packaging: Capacitor.
- Candidate API: Node.js + Fastify.
- Candidate relational database: PostgreSQL; pgvector only for justified retrieval workloads.
- Candidate cache/queue: Redis and BullMQ.
- Testing direction: Node test runner for current repository contracts; browser E2E and Android device tests when those runtimes are introduced.

Technology choices remain subject to compatibility, cost, operational simplicity and security review. Do not add large frameworks before a working vertical slice needs them.

## 5. First API implementation slice\nThe initial backend entry point is `server/api.mjs`, implemented with Node's built-in HTTP server to avoid adding a framework before deployment requirements are settled. It provides health/model discovery routes and an OpenAI-compatible non-streaming chat route. Provider credentials and the model identifier are read only from server environment variables. The endpoint validates message roles/content, limits request size and per-IP request frequency, applies an origin allowlist, uses an upstream timeout, and returns sanitized errors. Without all provider settings, chat responds with an explicit 503 instead of a mock completion.\n\nThis API is a development foundation. It is not yet production-ready: authentication, distributed rate limiting, persistent usage metering, provider-specific adapters, model-mode routing, streaming, request tracing, deployment hardening, and load testing remain required. Do not expose this server directly to public traffic until those controls and a deployment review are complete.\n\n## 6. Proposed repository evolution
Add these directories only as their corresponding implementation begins:
```text
apps/
  web/
  android/
services/
  api/
  ai-gateway/
  workers/
packages/
  contracts/
  shared/
  ui/
database/
  migrations/
tests/
  unit/
  integration/
  e2e/
  security/
```

Avoid moving the current root web files until the hosting/deployment path has been migrated and verified. GitHub Pages currently expects a static entry point; a directory move can break the live site if Pages configuration is not updated.

## 7. Security boundaries
- Browser code contains public configuration only.
- Provider API keys, database credentials, payment secrets and signing keys are server-side secrets.
- Authenticate and authorize every private resource on the server.
- Enforce per-user/per-workspace data isolation.
- Validate upload size, MIME type, file signature and processing limits.
- Use short-lived signed URLs or authenticated streaming for private files.
- Apply rate limits, quotas, audit logging and abuse controls.
- Store only necessary personal data and provide export/deletion paths.
- Do not trust a client-side credit balance; maintain a server-side append-only ledger.

## 8. Environments
- Local: developer machine with non-production data and placeholder environment variables.
- CI: ephemeral test environment; no production secrets by default.
- Preview: isolated deployment for review where supported.
- Production: protected secrets, monitoring, backups and controlled releases.

## 9. Release gates
A release requires:
- reproducible install/build;
- static and unit tests;
- integration/E2E tests for changed flows;
- dependency and secret scanning;
- security and privacy review proportional to risk;
- mobile/device checks for Android changes;
- successful deployment and smoke test;
- rollback plan and release notes.

## 10. Open architecture decisions
- Final web framework and migration timing.
- Hosting target for backend services.
- Authentication and OTP provider.
- Primary AI providers and model allowlist.
- Database and private object storage vendor.
- Queue and background worker deployment.
- Android application ID, signing and release channel.
- Billing provider and final credit/pricing specification.

These decisions must be recorded before the related production integration is activated.
