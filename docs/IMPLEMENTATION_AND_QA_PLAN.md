# MOOL AI — Implementation & Verification Plan

This document is the execution checklist for the unified MOOL AI product. The master feature catalogue remains the scope authority. A feature is never labelled complete merely because its card or screen exists.

## Product target

- One responsive web workspace and an Android-ready experience.
- Hindi and English UX, with accessible mobile-first layouts.
- Free and Premium tiers, with transparent limits.
- Modular frontend, secure backend, provider-neutral AI gateway, persistent user data.
- Real integrations only after credentials, permissions, tests and server-side safeguards are in place.

## Non-negotiable engineering rules

1. Never put provider API keys, database service-role keys, payment secrets or private tokens in frontend code.
2. Use typed interfaces between UI, API, AI providers and storage.
3. Keep every feature behind an explicit availability/status state until its backend is real.
4. Confirm destructive actions and paid actions; provide loading, success and error states.
5. Test narrow mobile screens, keyboard use, accessibility, network failures and empty states.
6. Keep credentials out of commits, logs, screenshots and issue reports.
7. Record actual test evidence; do not claim a build or deployment passed without a successful run.

## Ordered build sequence

| Order | Work package | Deliverable | Exit checks |
|---|---|---|---|
| 00 | Repository and release foundation | Vite configuration, GitHub Pages workflow, project documentation | Workflow completes; published assets load under the repository subpath |
| 01 | UI foundation | Design tokens, responsive shell, navigation, reusable buttons/cards/dialogs | Mobile and desktop layouts; no overlapping controls or unintended horizontal scroll |
| 02 | Assistant experience | Chat layout, conversations, model selector shell, prompt composer, streaming UI states | Empty/loading/error/stop states tested; no fake AI response |
| 03 | Backend foundation | API service, environment validation, health endpoint, typed request/response contracts | Secrets server-side; health and validation tests pass |
| 04 | Identity and persistence | Sign-in, sessions, profiles, conversation storage, per-user authorization | Access-control and data-isolation tests pass |
| 05 | AI gateway | Provider adapters, model routing, usage accounting, rate limits | Provider errors, timeouts, limits and streaming tested |
| 06 | Research | Search orchestration, source retrieval, citations, public-link reader | Sources are traceable; failures and unavailable pages handled |
| 07 | Files and knowledge | Secure uploads, PDF/document parsing, file library, summaries and exports | File limits, MIME validation, malware scanning strategy and ownership checks |
| 08 | Creation studio | Image, video, voice, transcription and writing integrations | Provider terms, consent, quotas and generated-asset handling verified |
| 09 | Developer workspace | Code assistance, multi-file projects, review and isolated execution | No arbitrary execution on the application server |
| 10 | Agents and automation | Plans, approvals, run history, pause/cancel/retry and scheduled tasks | Explicit user approval for consequential actions; audit trail |
| 11 | Billing and entitlements | Free/Premium plans, checkout, usage limits, invoices and cancellation | Webhook verification; server-side entitlement enforcement |
| 12 | Android delivery | Android packaging, permissions, deep links and device QA | Install, update, navigation, network and accessibility tests |
| 13 | Production hardening | Security review, monitoring, backups, privacy/export/deletion controls | Release checklist signed off with recorded evidence |

## Feature groups that must remain in scope

- Core assistant: multi-turn chat, history, rename/archive/delete, model selection, streaming, regenerate, edit/branch, copy/share/export, multilingual and file/image understanding.
- Research: multi-source research, citations, source list, link reader, comparison, PDF/web analysis, research projects and notes.
- Creation: image generation/editing, video/storyboards, voice, speech-to-text, transcription, writing studio and brand kits.
- Productivity: document/PDF chat, conversion, extraction, spreadsheets, charts, reports, presentations, library, folders, search, versions and exports.
- Developer tools: code generation/explanation/debugging/refactoring, project workspace, review, API helper, tests and isolated execution.
- Agents: explicit plans, tool routing, approvals, browser workflows, schedules, monitoring, audit trail and run controls.
- Platform: Google/email sign-in, recovery, profile, language/accessibility, web/Android, notifications, usage, support, admin, flags and health.
- Commercial: Free/Premium entitlements, secure payments, metering, invoices and cancellation.
- Trust: authorization, data isolation, validation, rate limits, safe uploads, encryption, export/deletion, retention, audit, tests, dependency checks, monitoring and backups.

## Current verified repository facts

- React + TypeScript + Vite frontend exists.
- Existing dashboard and tool catalogue are a UI foundation only; chat submission, attachments, web, voice and tool cards are placeholders.
- The project has no package lockfile at the time this plan was written.
- GitHub Pages deployment workflow and repository-subpath Vite base configuration have been added; successful CI/deployment still needs a green workflow run.
- No backend, authentication, database, live model connection, billing or Android package is verified yet.

## Release gate

Do not announce a public production launch until the build workflow is green, the deployed URL is checked on mobile and desktop, core flows pass, security/privacy checks are recorded, and all placeholder labels are honest.
