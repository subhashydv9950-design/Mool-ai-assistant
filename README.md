# MOOL AI

MOOL AI is a modular, provider-neutral AI workspace planned for web and Android.

**Engineering status:** The repository contains a chat-first web shell, browser-local history, a secure-boundary API foundation, server-side model-mode routing, and a browser adapter for text-only API conversations. A deployed production API, configured provider, live AI response, authentication, billing, and cloud sync are not yet verified.

## Product principles

- One Universal AI Command Center with specialist modules behind it.
- Modular architecture, typed contracts, clear service boundaries, and shared components.
- Provider-neutral AI gateway; all provider credentials stay server-side.
- Security, privacy, accessibility, observability, and testing are built in from the start.
- No feature is complete based on a visual placeholder.
- Capacity claims require repeatable load tests, measured service limits, and documented infrastructure.

## Planned architecture

- `apps/web`: responsive React + TypeScript client (planned migration).
- `apps/mobile`: Android packaging target using Capacitor.
- `services/api`: authenticated application API (current Node HTTP foundation).
- `services/ai-gateway`: model/provider routing boundary.
- `packages/`: shared contracts, validation, UI, and utilities.
- `database/`: versioned schema and migrations.

## Local development

Requirements: Node.js 22.12+ and npm.

```bash
npm install
npm run check
npm test
npm run build
npm run mobile:prepare

# Start the local API (provider remains unconfigured until server env is set)
npm run api:start

# Generate the native Android project once
npm run android:add

# After web changes, sync and open Android Studio
npm run android:sync
npm run android:open
```

## Frontend API configuration

The browser never stores provider credentials. After deploying the API, set `apiBaseUrl` in the public `config.js` file to the API base URL, for example `https://api.example.com`. Keep it empty until a trusted HTTPS API is deployed. Configure the API server's `ALLOWED_ORIGINS` to include the exact GitHub Pages origin:

`https://subhashydv9950-design.github.io`

The browser sends the selected MOOL mode and text conversation history to `POST /v1/chat/completions`. Provider model IDs and API keys remain server-side. File uploads and link-content retrieval are not connected and are blocked from submission rather than silently ignored.

## Container deployment preparation

The API can be built as a small Node 22 container from the repository root:

```bash
docker build -t mool-ai-api .
docker run --rm -p 3000:3000 --env-file .env mool-ai-api
```

Before exposing it publicly:

1. Use a trusted container host with HTTPS termination and a private environment-variable store.
2. Set `PORT` only if required by the host; the server listens on `0.0.0.0`.
3. Set `ALLOWED_ORIGINS` to the exact browser origin(s), including `https://subhashydv9950-design.github.io` for the published frontend. Do not use `*`.
4. Add provider base URL, API key and model ID as server-side secrets/environment variables. Never put them in `config.js`, GitHub Pages, Docker build arguments or image layers.
5. Configure request/egress limits, HTTPS, logs without prompt/secret leakage, spend limits at the provider, and an external rate limiter/authentication gateway before public use.
6. Confirm `GET /health` and a real provider request from an allowed origin before setting the public `config.js` API URL.

The current in-process IP throttle is per-instance and resets on restart. This container is a deployment artifact, not a production-readiness certification. Authentication, durable quotas, distributed throttling, abuse monitoring, and load/security testing remain required. Do not deploy publicly until those controls and expected operating costs have been reviewed.

## API foundation

The server entry point is `server/api.mjs`. It exposes `GET /health`, `GET /v1/models`, and `POST /v1/chat/completions`. Configure server-only `AI_PROVIDER_BASE_URL`, `AI_PROVIDER_API_KEY`, and `AI_PROVIDER_MODEL` settings for Auto. Optional Quick, Balanced, Deep and Code modes use their own model mappings and can override shared provider settings. With no provider configured, the API returns an explicit error; it never generates placeholder answers.

The API has initial origin, request-size, message-validation, bounded per-IP rate-limit storage, bounded HTTP timeouts, a 1 MiB provider-response limit, strict JSON response validation, redirect rejection, and sanitized-error controls. The browser bounds chat requests to 40 recent messages and 28 KiB. This is a development foundation, not a production deployment. Authentication, durable quotas, streaming, deployment hardening and production observability remain outstanding. Vision remains unavailable until image input is implemented.

## Secrets

Copy `.env.example` to `.env` for local API configuration. The `api:start` and `api:dev` scripts load that file through Node's `--env-file-if-exists` option; the Docker command loads it with `--env-file .env`. Never commit real API keys, payment secrets, database credentials, signing keys, or private tokens. Browser-exposed configuration is public and must never contain secrets.

## Quality gates

Run `npm run check` and `npm test` locally. CI results, production deployment, Android builds, and physical-device checks are reported separately; configured workflows are not proof of a successful run.

## Founder

Subhash Yadav  
Instagram: [@iamsubhash177](https://instagram.com/iamsubhash177)  
Email: yahu9950@gmail.com

## Product planning documents

- [Master Feature Catalogue](docs/MASTER-FEATURE-CATALOGUE.md) — all 24 capability categories.
- [Architecture Baseline](docs/ARCHITECTURE.md) — current repository reality and target services.
- [20-Part Development Roadmap](docs/DEVELOPMENT-ROADMAP.md) — implementation sequence and acceptance criteria.
- [Current Engineering Status](docs/CURRENT-STATUS.md) — implemented, partial, unimplemented and unverified work.
- [Android and Web Navigation Specification](docs/ANDROID-NAVIGATION-SPEC.md) — Back behavior and native Home/Recent Apps expectations.

A UI placeholder is not a completed feature. The catalogue and Definition of Done remain the scope baseline.
