# MOOL AI — Technical Architecture

**Status:** Proposed architecture for the approved full-scope product. This is a design baseline, not a claim that the systems have been implemented.

## 1. Architecture goals
- Deliver one coherent Web + Android product with a shared product experience.
- Keep the existing React + TypeScript + Vite foundation where practical, refactoring it into explicit modules.
- Use a modular monolith for the first backend release; split services only when scale, security or operational needs justify it.
- Keep AI vendors, search providers, storage and payment providers behind adapters.
- Centralize identity, permissions, files, jobs, usage, audit and notifications.
- Support asynchronous, long-running image/video/research/agent jobs.
- Make the system testable, observable, secure and cost-aware.

## 2. Recommended technology baseline

| Layer | Proposed baseline | Reason / constraint |
|---|---|---|
| Web | React + TypeScript + Vite | Reuse current repository foundation |
| UI | CSS tokens + accessible component primitives; evaluate a component library after audit | Consistent responsive interface |
| Android | Capacitor wrapper around shared web app initially | Reuse UI; native plugins for push, files and secure storage as needed |
| API | Node.js + TypeScript + Fastify | Typed, lightweight modular API |
| Validation/contracts | Zod + OpenAPI | Validate untrusted input and publish API contracts |
| Database | Managed PostgreSQL | Relational data, transactions and mature access controls |
| Vector search | pgvector or managed vector service | Retrieval over user-authorized knowledge |
| Authentication | Managed Auth provider (evaluate Supabase Auth or equivalent) | Email/Google, recovery and sessions |
| Object storage | Private S3-compatible bucket or managed storage | Uploaded/generated files; signed URLs only |
| Jobs | Redis + BullMQ or managed queue | Research, media, ingestion and agent jobs |
| Cache/rate limits | Redis or managed equivalent | Short-lived cache, throttling and job coordination |
| AI gateway | Internal provider-neutral adapter layer | Model routing, streaming, quotas and fallbacks |
| Observability | Structured logs, error tracking, metrics and traces | Debugging and service health |
| Testing | Vitest, API integration tests, Playwright, Android device tests | Unit through end-to-end coverage |
| CI/CD | GitHub Actions | Repeatable checks, build and deployment |

These are proposed defaults. Before implementation, verify pricing, regional availability, provider terms, data residency, free-tier limits and account eligibility. Do not add credentials or select a paid service without an explicit decision.

## 3. High-level system map

    Web Browser (React)                 Android App (Capacitor)
             |                                    |
             +------------- HTTPS API ------------+
                              |
                      API Gateway / Fastify
                              |
           +------------------+-------------------+
           |                  |                   |
      Identity & RBAC     Product Modules     Usage / Billing
           |                  |                   |
           |       +----------+----------+        |
           |       |          |          |        |
           |     Chat      Research    Files     Admin
           |       |          |          |        |
           +-------+----------+----------+--------+
                              |
                    AI Gateway / Tool Registry
                              |
             +----------------+----------------+
             |                |                |
          LLM APIs        Search APIs       Media APIs
             |                |                |
             +----------------+----------------+
                              |
                    Async Job Orchestrator
                              |
             +----------------+----------------+
             |                |                |
         PostgreSQL       Object Storage      Redis
         + pgvector        private files    queues/cache
                              |
                    Audit / Usage / Analytics

## 4. Application boundaries

### 4.1 Frontend applications
- apps/web: browser experience and responsive workspace.
- apps/mobile: Capacitor Android project and native plugin configuration.
- packages/ui: reusable components, tokens, icons and accessibility primitives.
- packages/shared: shared types, schemas, constants and safe client utilities.
- Frontend must never contain provider API keys, database service-role keys, payment secrets or private signing keys.
- Feature screens call typed API clients; they do not call model vendors directly.
- UI renders capability and availability states from server configuration.

### 4.2 Backend modules

Start as one deployable API with internal module boundaries:
- auth: session verification, user identity, account lifecycle.
- users: profile, preferences and privacy controls.
- workspaces: personal/team spaces, membership and roles.
- chat: conversations, messages and streaming orchestration.
- ai: provider adapters, model registry, routing and safety.
- research: search, fetch, extraction, citations and research runs.
- files: uploads, metadata, ownership, processing and signed downloads.
- generation: image/video/audio provider jobs and assets.
- learning: courses, notes, practice, quizzes and progress.
- business: business projects, templates and analytics workflows.
- social: content projects, calendars and creative assets.
- data: dataset ingestion, analysis jobs and chart metadata.
- developer: project metadata, Git provider adapter and sandbox requests.
- builder: generated project scaffolds, preview/build job orchestration.
- agents: tool registry, plans, runs, approvals and state machine.
- marketplace: plugin metadata, versions, permissions and review states.
- billing: plans, entitlements, usage and verified payment webhooks.
- notifications: in-app and push notification delivery.
- admin: feature flags, health and controlled support operations.
- audit: event records for sensitive operations.

Do not turn every module into a separate microservice at the start. Extract a module only when scaling, isolation or deployment needs justify the operational cost.

## 5. AI gateway design

Responsibilities:
- Provider adapter registry and capability metadata.
- Model allowlist, availability, context limits and modality support.
- Task-based routing with user override where permitted.
- Streaming normalization.
- Timeouts, bounded retries and provider error mapping.
- Per-user and per-workspace quotas.
- Token/usage/cost accounting and request IDs.
- Safety checks, prompt-injection boundaries and tool permission enforcement.
- Provider failover only when policy and data handling allow it.
- No silent model substitution when output or modality differs materially.

Conceptual adapter contract:

    interface AIProviderAdapter {
      id: string;
      capabilities(): Promise<ModelCapability[]>;
      generate(input: GenerateInput): Promise<GenerateResult>;
      stream(input: GenerateInput): AsyncIterable<GenerateEvent>;
    }

Use separate typed interfaces for embeddings, image, video, speech-to-text and text-to-speech; do not pretend every vendor supports every modality.

## 6. Initial logical data entities
- users, profiles, sessions, user_preferences
- workspaces, workspace_members, roles, permissions
- projects, project_members, project_files
- conversations, messages, message_attachments, conversation_summaries
- memory_items, memory_sources, memory_consent_events
- files, file_versions, file_processing_jobs
- research_projects, research_runs, research_sources, citations, research_notes
- generation_jobs, generated_assets, asset_versions
- datasets, analysis_runs, chart_specs, reports
- learning_paths, lessons, study_sessions, flashcards, quiz_attempts, progress_events
- business_projects, social_projects, content_calendar_items, brand_kits
- developer_projects, repository_connections, sandbox_runs
- agent_definitions, agent_runs, agent_steps, tool_permissions, approval_requests
- marketplace_items, plugin_versions, plugin_installations, plugin_scopes
- plans, subscriptions, entitlements, usage_events, payment_webhook_events
- notifications, audit_events, feature_flags, support_requests

Every tenant-owned row must carry an ownership key and be protected by server-side authorization. Add database row-level security where supported as defense in depth. Never trust a client-supplied user ID as proof of ownership.

## 7. API conventions
- Version external APIs under /api/v1.
- Use JSON schemas and consistent error envelopes.
- Authenticate every private route and authorize every resource access.
- Use cursor pagination for large lists.
- Use idempotency keys for payments and retryable external side effects.
- Stream chat through Server-Sent Events initially; evaluate WebSockets only if bidirectional needs justify them.
- Return job IDs for long-running tasks; expose status, progress, cancel and result endpoints.
- Generate and maintain OpenAPI documentation.

Initial route groups:
- /auth/*, /me, /preferences
- /workspaces/*, /projects/*
- /conversations/*, /messages/*, /chat/stream
- /models, /ai/capabilities
- /files/*, /uploads/*
- /research/*, /generation/*, /transcriptions/*
- /learning/*, /business/*, /social/*, /data/*
- /developer/*, /builder/*
- /agents/*, /approvals/*, /automations/*
- /marketplace/*, /integrations/*
- /usage/*, /plans/*, /billing/*
- /notifications/*, /privacy/*, /admin/*, /health

## 8. Async job and agent execution
Use a durable job state machine:
queued -> validating -> running -> succeeded | failed | cancelled | timed_out

Requirements:
- Persist job state and progress.
- Bound execution time, memory, concurrency and provider spend.
- Retry only retryable failures; use idempotency keys.
- Store output assets privately and return authorized references.
- Allow cancellation where provider APIs permit it.
- Redact sensitive values from recorded tool inputs/outputs.
- Require explicit approval before external writes, account changes, purchases, publishing, repository writes or irreversible actions.
- Run untrusted code only in disposable isolated sandboxes with no default secret or network access.

## 9. Security and privacy architecture
- HTTPS everywhere; secure cookies/session storage according to platform.
- Provider credentials in server-side secret management/environment only.
- Managed database with least-privilege roles and backups.
- Validate inputs; encode output; defend against injection and unsafe file types.
- Enforce ownership at API and data layer.
- Use private object storage and short-lived signed URLs.
- Apply per-user, per-IP and per-provider rate limits.
- Protect webhooks with signature verification and replay/idempotency checks.
- Separate admin privileges and audit sensitive actions.
- Treat retrieved web pages, uploaded documents and tool output as untrusted data.
- Do not let prompt text override tool permissions or system policy.
- Offer clear controls for memory, retention, export and account deletion.
- Define incident response, backup restoration and vulnerability disclosure before production.

## 10. Usage, plans and cost controls
- Store usage events server-side with user, workspace, provider, model, modality and request ID.
- Calculate entitlements server-side; never trust a frontend plan label.
- Enforce limits before expensive jobs and reconcile actual usage afterward.
- Provide user-visible estimates/limits where possible.
- Separate free quotas, premium entitlements and admin overrides.
- Keep payment provider behind an adapter; verify every webhook.
- Never store raw card data.

## 11. Android strategy
- Start with Capacitor to reuse the responsive web application.
- Use native plugins only for justified capabilities: secure storage, camera/file picker, microphone, notifications, share sheet and deep links.
- Request permissions just-in-time and explain why they are needed.
- Test Android back navigation, keyboard resize, offline states, upload/download, notifications and app updates.
- Consider a native Kotlin rewrite only if measurable performance or platform requirements cannot be met by the shared app.

## 12. Deployment environments
- local: developer environment with local/test credentials.
- preview: isolated test environment, no production data.
- staging: production-like integration and acceptance testing.
- production: protected secrets, backups, monitoring, rollback plan and reviewed release.

GitHub Pages can host a static frontend only. It cannot securely host the backend, database or provider secrets. The existing Pages site may remain a preview/static frontend during early phases; production requires separately hosted API and managed data services.

## 13. Observability and operations
- Structured JSON logs with request and job correlation IDs.
- Error tracking with sensitive data redaction.
- Metrics for latency, error rate, queue depth, provider failures and spend.
- Health/readiness endpoints.
- Alerts for failed jobs, elevated errors, unusual spend and backup failures.
- Database migration history and rollback strategy.
- Regular backup restore drills.
- Status page and support escalation process.

## 14. Architecture decision records

| ADR | Decision | Reason | Revisit when |
|---|---|---|---|
| ADR-001 | Modular monolith backend first | Lower operational complexity | A module needs independent scaling/isolation |
| ADR-002 | Provider-neutral AI gateway | Avoid vendor lock-in and centralize safety/cost | A provider requires specialized isolation |
| ADR-003 | PostgreSQL primary data store | Transactions and relational ownership | Workload proves specialized storage is needed |
| ADR-004 | Async queue for long-running tasks | Durable progress, retries and cancellation | Queue throughput/latency requires redesign |
| ADR-005 | Capacitor Android first | Shared UI and faster initial Android delivery | Native constraints justify Kotlin |
| ADR-006 | GitHub Pages is preview/static only | Static hosting cannot protect backend secrets | Backend hosting and custom domain are selected |

## 15. Open decisions before implementation
Do not guess or embed these decisions in code:
- Backend hosting provider and deployment region.
- Managed PostgreSQL/Auth/Storage provider and data residency.
- Redis/queue hosting choice.
- AI model vendors and approved models for each modality.
- Search and web-page extraction providers.
- Image/video/audio generation providers and their terms/quotas.
- Payment provider, tax handling and subscription policy.
- Domain, email delivery and push notification services.
- Budget, expected users and monthly usage ceilings.
- Privacy policy, retention schedule and applicable legal review.

## 16. Architecture acceptance checklist
- [ ] Every module has an owner, contract and dependency declaration.
- [ ] API keys and privileged credentials are server-side.
- [ ] User/workspace authorization is enforced on every private resource.
- [ ] Long-running jobs have state, limits, retries and audit records.
- [ ] External side effects have explicit approval and idempotency.
- [ ] Data export/deletion and memory controls are designed.
- [ ] Provider adapters can be replaced without rewriting product modules.
- [ ] CI checks, staging, monitoring and backups are defined.
- [ ] Android permissions and platform-specific behavior are documented.
