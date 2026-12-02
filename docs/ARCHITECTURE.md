# MOOL AI — Architecture Baseline
Version: 1.1
Last updated: 2026-12-02
Status: Initial architecture decision; implementation is incremental.

## 1. Current repository reality

The deployed entry point is currently a static web application:
- `index.html` — page structure and accessible controls.
- `styles.css` — visual system and responsive layout.
- `app.js` — browser interactions and localStorage chat history.
- `favicon.svg` — site icon.
- `server/api.mjs` — initial Node.js HTTP API.
- `server/model-engine.mjs` — server-side MOOL mode registry and provider resolution.
- `scripts/`, `tests/`, `.github/workflows/`, and `docs/` — quality gates and project records.

The current website is still a static frontend. A backend source foundation exists in the repository, but no public backend deployment, authentication service, database, cloud file storage or native Android project is verified.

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
- Candidate API: Node.js HTTP foundation; Fastify remains a candidate if service complexity warrants it.
- Candidate relational database: PostgreSQL; pgvector only for justified retrieval workloads.
- Candidate cache/queue: Redis and BullMQ.
- Testing direction: Node test runner for current repository contracts; browser E2E and Android device tests when those runtimes are introduced.

Technology choices remain subject to compatibility, cost, operational simplicity and security review. Do not add large frameworks before a working vertical slice needs them.

## 5. Backend API and model engine

The initial backend entry point is `server/api.mjs`, implemented with Node's built-in HTTP server. It provides:
- `GET /health` — service health and configured MOOL mode names only.
- `GET /v1/models` — public MOOL mode identifiers, not provider model IDs.
- `POST /v1/chat/completions` — validated non-streaming chat requests.

The model registry in `server/model-engine.mjs` resolves Auto, Quick, Balanced, Deep and Code to server-side provider settings. Each mode can use an independent OpenAI-compatible provider URL and API key, or inherit shared provider connection settings. Model IDs remain server-side. Unsupported modes and unconfigured modes fail explicitly; no silent model substitution occurs. Vision is not enabled until image input validation and a vision adapter exist.

Initial controls include an origin allowlist, request size/message validation, bounded HTTP timeouts and header count, bounded in-memory per-IP throttling, a 1 MiB provider-response cap, strict JSON response validation, redirect rejection, upstream timeout, provider URL validation, and sanitized upstream errors. The browser limits chat requests to 40 recent messages and 28 KiB to match the API contract. These are development safeguards, not a production security certification.

A minimal Node 22 container build is provided by `Dockerfile`; it runs as the unprivileged Node user and exposes `/health` for container health checks. Production work still required: authentication, distributed rate limiting, persistent usage metering, provider-specific adapters, model capability checks, mode entitlement enforcement, streaming, retries/fallback policy, request tracing, deployment hardening, and load testing. Do not expose this server directly to public traffic until those controls and a deployment review are complete.

## 6. Proposed repository evolution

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
- Primary AI providers and exact production model allowlist.
- Database and private object storage vendor.
- Queue and background worker deployment.
- Android application ID, signing and release channel.
- Billing provider and final credit/pricing specification.

These decisions must be recorded before the related production integration is activated.
