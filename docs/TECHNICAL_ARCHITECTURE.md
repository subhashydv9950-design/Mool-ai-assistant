# MOOL AI — Technical Architecture Baseline

**Status:** Proposed baseline; vendor choices remain subject to proof-of-concept, security review, cost modelling and deployment testing.

## 1. Product and system boundaries

MOOL AI is a multi-tenant AI workspace. The web and Android clients are untrusted presentation clients. All identity, authorization, credit accounting, provider calls, file access, scheduled work and external write operations must be enforced by server-side services.

Initial delivery should use a **modular monolith** for the application API, with independently scalable workers and a provider-neutral AI gateway. Split services only when measured throughput, deployment isolation, team ownership or failure domains justify the operational cost. Avoid premature microservices.

## 2. Proposed technology direction

| Layer | Candidate | Decision rule |
|---|---|---|
| Web | React, TypeScript, Vite | Strict types, accessible responsive UI |
| Android | Capacitor | Shared web client; native plugins only where required |
| API | Node.js, TypeScript, Fastify | Schema validation, rate limits, structured logging |
| Database | PostgreSQL | Transactions, relational integrity, tenant isolation |
| Vector search | pgvector initially | Evaluate retrieval quality and index cost |
| Jobs | Redis + BullMQ candidate | Durable jobs, bounded retries, dead-letter handling |
| Object storage | Private S3-compatible storage | Signed URLs, encryption, lifecycle policies |
| API contracts | OpenAPI + runtime schemas | Generated/validated client contracts |
| Tests | Vitest, API integration, Playwright | Unit through production-like load tests |
| Observability | OpenTelemetry-compatible traces, metrics, logs | No secrets or raw sensitive prompts in logs |

These are candidate choices, not proof that infrastructure has been provisioned. Hosting, managed database, queue, auth, payment gateway, AI vendors and data residency must be evaluated before production configuration.

## 3. Logical architecture

1. **Clients:** web and Android; no privileged provider keys.
2. **Edge:** TLS, WAF/CDN, bot controls, request-size limits and coarse abuse protection.
3. **Identity:** managed authentication integration, verified sessions, MFA/step-up for sensitive actions.
4. **API layer:** schema validation, tenant resolution, authorization, idempotency and rate limits.
5. **Domain modules:** conversations, projects, files, credits, subscriptions, research, media, agents and administration.
6. **AI gateway:** provider adapters, model capability registry, policy checks, routing, timeouts, retries, fallback and usage metering.
7. **Async workers:** media processing, document extraction, research tasks, notifications and scheduled automations.
8. **Data layer:** PostgreSQL, private object storage, cache/queue, audit events and backups.
9. **Operations:** metrics, traces, structured logs, alerts, deployment controls and incident procedures.

## 4. Multi-tenancy and data model

Every tenant-owned row must carry a tenant/workspace identifier and be protected by authorization checks and PostgreSQL row-level security where appropriate. Never rely on a client-supplied tenant ID alone. Use foreign keys, unique constraints, transaction boundaries and append-only financial/audit ledgers. Define retention, export and deletion workflows before storing user content.

## 5. AI request lifecycle

- Authenticate the user and resolve workspace membership.
- Validate request shape, input size, file type and policy.
- Check quota/credit reservation atomically; do not debit final credits before successful billable completion.
- Resolve intent and permitted capabilities.
- Select a model using capability, latency, privacy, cost and availability policy.
- Execute with bounded timeout, cancellation, retry budget and provider circuit breaker.
- Normalize output and usage metadata; validate tool results.
- Commit usage/ledger changes idempotently and persist conversation state.
- Return trace ID and safe error details; never expose provider credentials or internal stack traces.

Tool execution must use allowlists, scoped credentials, explicit permission checks and approval gates for external writes, purchases, deletion or other consequential actions.

## 6. Reliability and scale

- Stateless API instances behind a load balancer; scale horizontally.
- Separate latency-sensitive interactive requests from long-running background jobs.
- Apply per-user, per-tenant, per-provider and global concurrency limits.
- Use queue backpressure, bounded retries with jitter, dead-letter queues and replay tooling.
- Cache only data with explicit privacy and invalidation rules.
- Add database connection pooling, query budgets, indexes, read replicas only when measurements justify them.
- Define SLOs, error budgets, capacity targets, RPO/RTO and incident runbooks before launch.
- Run staged load tests (baseline, ramp, spike, soak and failure injection) against production-like infrastructure. No user-capacity number is promised until these tests pass.

## 7. Security baseline

Threat model tenant isolation, prompt injection, unsafe tool use, account takeover, credential leakage, file malware, SSRF, webhook spoofing, payment replay, denial of service and data exfiltration. See [SECURITY_AND_PRIVACY.md](SECURITY_AND_PRIVACY.md).

## 8. Delivery order

Repository foundation → architecture/contracts → design system/app shell → auth/tenant model → API/database/storage → AI gateway → command center/chat → research/files/voice/creative tools → learning/builders/business/data → agents/marketplace → billing/payments → admin/security hardening → Android packaging, load testing and production release.

## 9. Open architecture decisions

- Auth vendor and account recovery/MFA policy.
- Hosting region, database provider, backup and disaster-recovery plan.
- AI model/provider shortlist, data processing terms and per-model cost limits.
- Payment gateway and UPI mandate/renewal support.
- File storage and malware scanning provider.
- SLOs, launch capacity, budget and operational ownership.

No secrets, production endpoints or vendor lock-in should be added until these decisions are reviewed.
