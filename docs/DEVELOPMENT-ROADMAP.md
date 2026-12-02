# MOOL AI — Development Roadmap
Version: 1.0
Status: Master plan baseline
Repository: subhashydv9950-design/Mool-ai-assistant
Primary branch: main

## Delivery strategy
Build in 20 main parts. Each part is divided into small independently testable modules. The 24 feature categories in MASTER-FEATURE-CATALOGUE.md are all in scope; no category is silently dropped. A part may span multiple releases. Avoid arbitrary completion percentages.

## Current verified baseline (2026-12-02)

- Static chat-first web shell remains the published frontend foundation.
- Browser-local chat history, navigation, settings, attachments UI and feature prompt selection are present.
- Initial Node HTTP API and server-side Auto, Quick, Balanced, Deep and Code mode routing are implemented in source.
- Browser adapter sends text-only conversation history and the selected MOOL mode to a configured API base URL; public `config.js` contains no credentials.
- File uploads and link retrieval are not connected; the browser blocks attachment submission instead of implying they were processed.
- Capacitor preparation now copies the public API config into Android web assets; native build/device behavior still requires verification.
- GitHub Actions workflow and static/API tests exist, but no successful run/status was returned for the latest source head at this audit.
- Live GitHub Pages runtime, deployed API, provider responses, Android APK and physical-device behavior are not verified.
- Latest known main commit at this baseline update: 2d071125eb0249234b83040e6260a2dfa775602d.

## Part 01 — Repository and engineering foundation
Modules:
1. Audit current tree, runtime, hosting and existing code before replacing anything.
2. Define environments, package/dependency strategy and configuration.
3. Establish feature flags, shared types/contracts and error conventions.
4. Document architecture, setup, test and release commands.
5. Make CI checks reliable and visible; add manual dispatch only if useful.
Acceptance: reproducible local setup, clean build, CI run for current commit, no secrets in client code.

## Part 02 — Design system and responsive UI
Modules:
1. Tokens: Obsidian/Champagne Gold palette, typography, spacing, elevation and motion.
2. Reusable buttons, fields, dialogs, menus, cards, tabs, toast, skeleton and empty states.
3. Responsive desktop/tablet/mobile layouts.
4. Keyboard and accessibility behavior.
5. Screen inventory and route-to-screen mapping.
Acceptance: consistent layout, no overflow/overlap, accessible focus and contrast, visual QA at target breakpoints.

## Part 03 — Navigation and Android system behavior
Modules:
1. Choose explicit routing/state architecture and route registry.
2. Web history integration with pushState/popstate and deep-link refresh.
3. Back-stack semantics: one press = one step.
4. Modal/menu priority and nested route handling.
5. Tab-specific stack/state restoration where appropriate.
6. Capacitor Android App backButton event handling.
7. Leave Home and Recent Apps to Android OS.
8. Draft/state persistence across background/foreground.
9. Test three-button and gesture navigation on real Android devices.
Acceptance: documented navigation matrix passes on browser and Android; no accidental app exit or trapped navigation.

## Part 04 — Chat and conversation management
Modules: streaming transport contract, message states, stop/retry, edit/regenerate, markdown/code/math rendering, history persistence, search/folders/pin/archive/export, branching, feedback, share and temporary chat.
Acceptance: real backend responses when AI gateway is connected; local-only fallback clearly labelled during development.

## Part 05 — Universal AI Command Center
Modules: intent taxonomy, command composer, tool registry, context selection, routing UI, approvals, unified task status and result presentation.
Acceptance: commands route to real enabled tools; unsupported tasks are explained rather than faked.

## Part 06 — Backend API
Modules: Fastify service, API versioning, auth middleware, validation, rate limits, streaming, job endpoints, structured errors, OpenAPI docs, observability.
Acceptance: API integration tests, authentication/authorization and rate-limit tests pass.

## Part 07 — Database and file storage
Modules: PostgreSQL schemas/migrations, user/workspace/chat/project data, pgvector memory, Redis, BullMQ, private object storage, retention/deletion, backups and restore.
Acceptance: migrations repeat safely; tenant isolation and backup restore tested.

## Part 08 — AI gateway and model orchestration
Modules: provider interface, secure secrets, capability registry, model routing, MOOL modes, streaming, tool calls, fallback, timeout/cancel, cost/credit metering, provider health.
Acceptance: at least one real provider end-to-end; adapter contract tests; no secrets shipped to client.

## Part 09 — Memory and personalization
Modules: consent, memory summary, scoped retrieval, user edits, project memory, deletion/export, context budgets and temporary chat.
Acceptance: retrieval is scoped, inspectable and controllable; deletion behavior tested.

## Part 10 — Search and Deep Research
Modules: search adapters, URL fetch/reader, source extraction, citations, multi-step research jobs, reports, source history and export.
Acceptance: source-backed results with traceable citations and failure states.

## Part 11 — Image Studio
Modules: provider adapters, prompt builder, generation/edit workflows, image upload, variations, safety checks, history, credits and export.
Acceptance: actual image provider call and output lifecycle tested.

## Part 12 — Video Studio
Modules: provider selection, asynchronous render jobs, image/text inputs, status polling/webhooks, transcription/subtitles, summaries, export and credit reconciliation.
Acceptance: real supported provider workflow tested; cancellation and failed-job credit behavior tested.

## Part 13 — Documents and File Studio
Modules: upload validation, private storage, extraction, PDF/DOCX/XLSX/PPTX/CSV processing, OCR, multi-file Q&A, conversion and export.
Acceptance: format fixtures, size limits, malware/validation checks, deletion and authorization tests.

## Part 14 — Voice and multilingual
Modules: microphone permissions, STT/TTS adapters, streaming voice, transcription, translation, locale registry and language QA.
Acceptance: permissions, recording indicators, retention and tested language capability matrix.

## Part 15 — Learning Studio
Modules: tutor flows, curriculum/subject templates, quizzes, flashcards, revision plans, progress and age-appropriate safeguards.
Acceptance: reliable saved progress and tested educational flows.

## Part 16 — Developer Studio and app builder
Modules: editor, safe preview/sandbox, code assistant, test runner, GitHub connector, repository operations with confirmation, templates and build/deploy integrations.
Acceptance: sandbox isolation, permission review and end-to-end sample project workflow.

## Part 17 — Writing, business and social media
Modules: writing templates, tone controls, resume/email/report flows, brand context, campaign planning, platform-specific content and export.
Acceptance: complete draft/edit/export flows; external publishing only after explicit approval.

## Part 18 — Data analytics and productivity
Modules: CSV/XLSX pipeline, sandboxed analysis, SQL preview/approval, charts, reports, notes, tasks, reminders and calendar connectors.
Acceptance: safe query execution, correct calculations and persisted productivity items.

## Part 19 — Agents, automations, integrations and marketplace
Modules: agent registry, workflow graph, schedules/triggers, approvals, run logs, retries, connector permissions, marketplace metadata and disconnect/revoke.
Acceptance: deterministic workflow tests, cancellation, audit trail and approval gates.

## Part 20 — Projects, accounts, billing, admin, security and release
Modules:
1. Projects/team workspace and roles.
2. Guest/email/Google/OTP authentication as provider configuration allows.
3. Plans, credit ledger, UPI checkout and server-side payment verification.
4. Admin and support controls.
5. Security/privacy review, policies and incident response.
6. Capacitor Android packaging, signing, native permissions and release pipeline.
7. Full test matrix, production deployment, backup/restore and monitoring.
Acceptance: production readiness review signed off; web and Android releases independently verified.

## Cross-part dependencies
- Parts 01–03 precede major feature expansion.
- Parts 04–05 depend on stable routing and API contracts.
- Parts 06–08 establish the backend and real AI execution.
- Parts 09–19 depend on shared auth, storage, AI gateway and permissions as applicable.
- Part 20 integrates production account, billing, security and release work; foundational security must still be applied from Part 01 onward.

## Current next actions
1. Verify Pages configuration and deployment workflow against the latest main commit.
2. Inspect full current frontend behavior and establish a route/screen inventory.
3. Add navigation architecture without breaking the existing UI.
4. Implement and test web Back/Forward semantics.
5. Establish Capacitor 8 dependencies/configuration and a reproducible web asset preparation step.\n6. Generate the Android shell, wire the packaged App plugin bridge, then implement and physically test native Back handling; preserve native Home/Recent Apps.
7. Add browser E2E tests and Android device test checklist.
8. Continue Part 02 and Part 04 only after navigation contracts are stable.

## Change control
- This roadmap and the feature catalogue are the baseline.
- New requirements are appended with a version/date and mapped to a category and development part.
- Existing scope is not removed without explicit product-owner approval.
- Never report a feature as complete based on a placeholder, mock response or UI-only implementation.
