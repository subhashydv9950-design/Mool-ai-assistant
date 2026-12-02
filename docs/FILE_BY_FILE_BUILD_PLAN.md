# MOOL AI — File-by-File Build Plan

**Purpose:** Exact ordered file/folder plan for implementation. This is a plan, not a set of files already created.  
**Repository today:** React + TypeScript + Vite files currently live at the repository root.  
**Migration rule:** Do not delete or move current working source until the baseline audit and first refactor tests pass.

## 1. Target repository structure

    MOOL-AI/
    ├── apps/
    │   ├── web/
    │   │   ├── index.html
    │   │   ├── package.json
    │   │   ├── vite.config.ts
    │   │   ├── tsconfig.json
    │   │   └── src/
    │   │       ├── main.tsx
    │   │       ├── App.tsx
    │   │       ├── app/
    │   │       │   ├── AppProviders.tsx
    │   │       │   ├── router.tsx
    │   │       │   ├── routeConfig.ts
    │   │       │   └── featureRegistry.ts
    │   │       ├── components/layout/
    │   │       ├── components/common/
    │   │       ├── features/
    │   │       │   ├── auth/
    │   │       │   ├── chat/
    │   │       │   ├── research/
    │   │       │   ├── files/
    │   │       │   ├── writing/
    │   │       │   ├── image-studio/
    │   │       │   ├── video-studio/
    │   │       │   ├── voice-studio/
    │   │       │   ├── learning/
    │   │       │   ├── business/
    │   │       │   ├── social/
    │   │       │   ├── data-intelligence/
    │   │       │   ├── developer/
    │   │       │   ├── app-builder/
    │   │       │   ├── agents/
    │   │       │   ├── automation/
    │   │       │   ├── marketplace/
    │   │       │   ├── billing/
    │   │       │   ├── notifications/
    │   │       │   ├── teams/
    │   │       │   └── settings/
    │   │       ├── lib/
    │   │       ├── hooks/
    │   │       ├── styles/
    │   │       └── test/
    │   ├── api/
    │   │   ├── package.json
    │   │   └── src/
    │   │       ├── server.ts
    │   │       ├── app.ts
    │   │       ├── config/env.ts
    │   │       ├── plugins/
    │   │       ├── middleware/
    │   │       ├── modules/
    │   │       │   ├── auth/
    │   │       │   ├── users/
    │   │       │   ├── workspaces/
    │   │       │   ├── chat/
    │   │       │   ├── ai/
    │   │       │   ├── research/
    │   │       │   ├── files/
    │   │       │   ├── generation/
    │   │       │   ├── learning/
    │   │       │   ├── business/
    │   │       │   ├── social/
    │   │       │   ├── data/
    │   │       │   ├── developer/
    │   │       │   ├── builder/
    │   │       │   ├── agents/
    │   │       │   ├── marketplace/
    │   │       │   ├── billing/
    │   │       │   ├── notifications/
    │   │       │   ├── admin/
    │   │       │   └── audit/
    │   │       ├── jobs/
    │   │       └── test/
    │   └── mobile/
    │       ├── capacitor.config.ts
    │       └── android/
    ├── packages/
    │   ├── shared/src/types/
    │   ├── shared/src/schemas/
    │   ├── ui/src/
    │   ├── ai-contracts/src/
    │   └── config/
    ├── infra/
    │   ├── docker/
    │   ├── database/migrations/
    │   ├── deploy/
    │   └── monitoring/
    ├── scripts/
    ├── docs/
    ├── .github/workflows/
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── pnpm-workspace.yaml
    └── pnpm-lock.yaml

## 2. Standard module file pattern

Backend module files, created only when the phase begins:
- routes file: HTTP route registration.
- schema file: request/response validation.
- service file: business logic.
- repository file: database access.
- types file: module-specific types.
- test file: unit/integration tests.
- README: capability, dependencies, environment variables and limitations.

Frontend feature files:
- index file: public module exports.
- page component: page composition.
- components folder: feature-specific UI.
- API file: typed API functions.
- hooks file: data/state hooks.
- types file: UI-specific types if not in shared contracts.
- tests: component and interaction tests.

Do not create empty placeholder files for every planned feature. Create a module when its phase begins and dependencies are available.

## 3. Ordered file creation and migration

### Phase 00 — Baseline audit (no destructive changes)
1. docs/BASELINE_AUDIT.md — current file inventory, known defects, build/deploy findings.
2. docs/MASTER_FEATURE_CATALOGUE.md — approved full feature scope and status definitions.
3. docs/TECHNICAL_ARCHITECTURE.md — architecture and decision baseline.
4. docs/FILE_BY_FILE_BUILD_PLAN.md — this sequence and file ownership.
5. docs/TESTING_AND_RELEASE.md — test matrix and release gates.
6. docs/SECURITY_AND_PRIVACY.md — threat model and data handling baseline.

Exit: existing root source is understood; no source deletion or restructuring until baseline is recorded.

### Phase 01 — Monorepo and tooling
1. Root package.json — workspace scripts and package manager metadata.
2. pnpm-workspace.yaml — workspace package declarations.
3. .gitignore — build outputs, local env files and generated artifacts.
4. .env.example — variable names only; never real credentials.
5. packages/config/package.json and shared TypeScript/lint configuration.
6. packages/shared/package.json and packages/shared/tsconfig.json.
7. packages/shared/src/types/common.ts — IDs, timestamps, pagination and result types.
8. packages/shared/src/schemas/common.schema.ts — shared validation primitives.
9. apps/web/package.json, apps/web/vite.config.ts, apps/web/tsconfig.json and apps/web/index.html.
10. Move current src/main.tsx, src/App.tsx and src/styles.css into apps/web/src only after import paths and baseline checks are updated.
11. apps/web/src/main.tsx, apps/web/src/App.tsx and apps/web/src/app/AppProviders.tsx.
12. apps/web/src/styles/tokens.css, globals.css and utilities.css.
13. packages/ui/package.json and foundational Button, Input, Dialog, Card, Toast and navigation components.
14. apps/web/src/app/featureRegistry.ts — server-driven availability labels, not fake enabled controls.
15. apps/web/src/test/setup.ts and first UI smoke tests.

Exit: clean install, typecheck, lint, unit test and production build pass; desktop/mobile shell renders.

### Phase 02 — Routing, API client and UI states
1. apps/web/src/app/router.tsx and routeConfig.ts.
2. apps/web/src/lib/env.ts — safe public config validation only.
3. apps/web/src/lib/apiClient.ts — typed HTTP client and normalized errors.
4. apps/web/src/lib/eventStream.ts — authenticated streaming strategy.
5. common LoadingState, ErrorState, EmptyState and ConfirmDialog components.
6. layout AppShell, Sidebar and Topbar components.
7. settings feature — language, theme and accessibility preferences.

Exit: navigation, responsive layout, error/empty/loading states and keyboard accessibility pass.

### Phase 03 — Backend and database foundation
1. apps/api/package.json and apps/api/tsconfig.json.
2. apps/api/src/config/env.ts — required server environment validation.
3. apps/api/src/app.ts — Fastify app composition.
4. apps/api/src/server.ts — startup and graceful shutdown.
5. requestContext and observability plugins.
6. database plugin and connection lifecycle.
7. rateLimit plugin.
8. infra/database/migrations/0001_initial_extensions.sql.
9. health routes and tests.
10. apps/api/src/test — API test harness and fixtures.

Exit: health endpoint, migration runner, config validation, structured logs and API integration tests pass.

### Phase 04 — Identity and workspace ownership
1. auth plugin.
2. auth routes, service and schema.
3. users routes, service and repository.
4. workspaces routes, service, repository and schema.
5. migration 0002_identity_workspaces.sql.
6. web auth feature: login, callback, recovery and session UI.
7. web auth client.
8. authorization and cross-user isolation tests.

Exit: sign-in, recovery, logout, workspace roles and access-control tests pass.

### Phase 05 — Shared files, jobs, notifications and audit
1. API files module: routes, schema, service, repository and tests.
2. migration 0003_files_jobs_audit.sql.
3. jobs queue, worker and job state machine.
4. audit event writer and query policy.
5. notifications preferences, service and routes.
6. web files feature: upload, library, preview and error states.
7. web notifications inbox and preferences.
8. local database/queue development configuration.

Exit: upload ownership, file validation, signed URL expiry, job retry and audit tests pass.

### Phase 06 — AI gateway and metering
1. packages/ai-contracts model, generation and event contracts.
2. AI types and schemas.
3. provider interface.
4. Provider-specific adapter files only after vendor selection.
5. model registry.
6. routing service.
7. streaming service.
8. usage service.
9. migration 0004_ai_usage.sql.
10. AI routes and tests.
11. web chat composer, thread, message, model selector and stream states.

Exit: real provider test, stream completion/cancel, timeout, quota, error mapping and usage accounting pass.

### Phase 07 — Chat, memory and projects
1. API chat routes, schema, service, repository and tests.
2. migration 0005_chat_memory_projects.sql.
3. memory service with explicit user controls and consent.
4. web chat history, rename, archive, delete, branch and export.
5. web projects switcher and workspace context.
6. end-to-end chat, history, authorization and memory deletion tests.

Exit: persistent multi-turn chat works across sessions and memory settings are respected.

### Phase 08 — Research Lab
1. research schema and routes.
2. research service, repository and source adapters.
3. migration 0006_research_sources.sql.
4. web research search, run progress, source list, citation view and report export.
5. source attribution, unsafe-page and prompt-injection tests.

Exit: citations map to retrieved sources; source failures and conflicting claims are handled.

### Phase 09 — Documents and productivity
1. file processing parser registry and processing jobs.
2. document extraction, summary and export services.
3. migration 0007_documents_knowledge.sql.
4. web document chat and export.
5. first CSV analysis UI.
6. file size/type, data isolation, export and parser-failure tests.

Exit: supported documents can be processed, summarized and exported with ownership enforced.

### Phase 10 — Creation studios
1. generation provider interfaces, jobs, assets and routes.
2. migration 0008_generation_assets.sql.
3. web writing feature.
4. web image-studio feature.
5. web video-studio feature.
6. web voice-studio feature.
7. provider adapters after provider and terms review.
8. usage, consent, moderation, asset ownership and cancellation tests.

Exit: each enabled modality has a real provider path and truthful capability/limit display.

### Phase 11 — Learning, Business, Social and Data modules
1. API learning schemas, services, repositories, routes and tests.
2. migration 0009_learning.sql.
3. web learning feature.
4. API business module and web business feature.
5. migration 0010_business.sql.
6. API social module and web social feature.
7. migration 0011_social_content.sql.
8. API data module and web data-intelligence feature.
9. migration 0012_data_analysis.sql.
10. module-specific accuracy, import validation, privacy and export tests.

Exit: each module supports a complete, tested user journey using real stored data and available AI capabilities.

### Phase 12 — Developer Studio and App Builder
1. API developer repository adapter and project metadata.
2. API sandbox interface and execution policy.
3. API builder generation and preview jobs.
4. migration 0013_developer_builder.sql.
5. web developer feature.
6. web app-builder feature.
7. Git permission review, diff approval, sandbox escape and resource-limit tests.

Exit: repository operations require explicit scope and approval; code runs only in isolated sandboxes.

### Phase 13 — Agents, Automation and Marketplace
1. agent tool registry, schema, service and routes.
2. agent approval service and run state machine.
3. automation triggers, schedules and worker jobs.
4. marketplace catalog, permissions and review states.
5. migration 0014_agents_marketplace.sql.
6. web agents, automation and marketplace features.
7. approval, idempotency, retry, permission escalation and audit tests.

Exit: agent plans are visible, tools are scoped, consequential actions require approval, and runs can be stopped/recovered.

### Phase 14 — Teams, admin and support
1. Team invitation, role and membership endpoints/UI.
2. admin feature flags, health and controlled support actions.
3. web teams, settings and admin features.
4. migration 0015_teams_admin.sql.
5. tenant isolation, role escalation and admin audit tests.

Exit: team data is isolated and admin operations are least-privilege and audited.

### Phase 15 — Billing and entitlements
1. billing plans, entitlements, usage and webhook adapters.
2. migration 0016_billing.sql.
3. web plan display, usage and subscription screens.
4. Select payment provider only after business/legal review.
5. webhook signature, replay, idempotency and entitlement bypass tests.

Exit: server enforces plans and verified payment events reconcile correctly.

### Phase 16 — Android application
1. apps/mobile/package.json and capacitor.config.ts.
2. Capacitor initialization and Android project generation.
3. Secure storage, file picker, camera/microphone, share and push plugins as required.
4. Deep links, app icons, splash screen and Android navigation.
5. Device test checklist and release signing process.
6. Android installation, update, network, permission and accessibility tests.

Exit: signed test build installs and all launch-critical flows pass on supported devices.

### Phase 17 — Production hardening
1. infra/deploy staging and production configuration.
2. GitHub Actions CI: install, lint, typecheck, tests, build and security checks.
3. infra/monitoring dashboards, alerts and health checks.
4. Backup/restore and incident runbooks.
5. Final security and testing/release evidence.
6. Performance, accessibility, penetration and disaster-recovery review.

Exit: production launch checklist approved; rollback and support processes tested.

## 4. Naming and coding rules
- Use TypeScript strict mode and avoid any except at validated third-party boundaries.
- Keep one responsibility per file; split large files by domain, not arbitrary line count.
- Use kebab-case for folders and descriptive PascalCase for React components.
- Use schema files for runtime validation, types files for types, service files for business logic, repository files for persistence and routes files for HTTP.
- Do not duplicate API contracts between frontend and backend; share versioned schemas/types.
- Keep provider-specific logic inside adapters.
- Add tests next to each module or in its test directory.
- Do not add unused placeholder code or fake sample responses to production paths.
- Every file change must include its path, purpose, dependency, tests and completion status in PR/commit notes.

## 5. Current repository mapping

| Existing path | Current role | Planned action |
|---|---|---|
| index.html | Vite HTML entry | Move to apps/web/index.html during Phase 01 |
| src/main.tsx | React bootstrap | Move to apps/web/src/main.tsx; retain minimal bootstrap |
| src/App.tsx | Current dashboard and placeholder interactions | Refactor into app shell and feature routes; do not discard without migration |
| src/styles.css | Current global styles | Split into tokens, globals and feature styles |
| vite.config.ts | Current Vite config | Move/refine as apps/web/vite.config.ts |
| package.json | Current root app package | Convert to workspace root; create apps/web/package.json |
| tsconfig files | Current TypeScript setup | Consolidate shared base config and app-specific configs |
| docs/MASTER_FEATURE_CATALOGUE.md | Existing feature scope | Update to approved full scope |
| README.md | Project entry documentation | Update with workspace commands and truthful status |

## 6. Critical path

Repository audit -> tooling/workspaces -> shared contracts -> backend + database -> identity/authorization -> files/jobs/audit -> AI gateway -> chat -> research/documents/media -> learning/business/social/data -> developer/builder -> agents/marketplace -> teams/admin -> billing -> Android -> production hardening.

Parallel work is allowed only when dependencies and API contracts are stable. Do not start paid integrations, Android polish or marketplace execution before identity, permission, usage and audit foundations exist.

## 7. Completion tracking template

For every module, record:
- Owner:
- Status:
- Dependencies:
- Files created/changed:
- API contracts:
- Database migrations:
- Provider/integration:
- Unit tests:
- Integration/E2E tests:
- Security/privacy checks:
- Build/deployment evidence:
- Known limitations:
- Verified on:
