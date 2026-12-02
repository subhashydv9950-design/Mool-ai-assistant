# MOOL AI — Master Feature Catalogue

**Product:** MOOL AI Assistant  
**Vision:** One secure, modular AI workspace for learning, research, creation, business, software development and personal productivity.  
**Platforms:** Responsive Web + Android  
**Languages:** Hindi + English first; extensible multilingual support  
**Plans:** Free + Premium with transparent entitlements  
**Approved scope:** ALL previously discussed and newly approved modules. No approved module is silently dropped; delivery is phased and dependency-aware.

## Product principles
1. A feature is not Live because a screen, button, mock response or menu item exists. It is Live only after its real service, authorization, error states, tests and user-facing verification pass.
2. Build shared foundations once: identity, permissions, files, AI gateway, usage metering, audit and notifications.
3. Keep provider credentials and privileged operations on the server.
4. Use replaceable provider adapters rather than hard dependencies on one AI vendor.
5. Make long-running tasks observable, cancellable where safe and recoverable.
6. Design mobile-first, accessible and responsive interfaces without overlapping controls or unintended horizontal scrolling.
7. Distinguish Planned, Designing, Developing, Testing, Live, Disabled and Blocked states honestly.

## 1. Core AI Assistant
- Multi-turn conversations, persistent history, search, folders and projects.
- Rename, archive, pin, export and delete conversations.
- Model selector, model descriptions, capability labels and availability states.
- Model routing based on task, user choice, cost, latency and entitlement.
- Streaming responses, stop, retry, regenerate, edit prompt and branch conversation.
- Copy, share, quote, feedback and export responses.
- System instructions, custom assistant profiles and saved prompts.
- Context controls, conversation summaries and long-context handling.
- Hindi/English conversations and configurable language preferences.
- Text, image, audio and supported document understanding.
- User-controlled memory with consent, source visibility and deletion controls.
- Multi-model answer comparison and response evaluation.
- Safe tool calling with permission checks, approvals and audit events.
- Empty, loading, offline, rate-limit, timeout and provider-error states.

## 2. Personal AI Assistant and Command Centre
- Personal AI profile, preferences and custom instructions.
- Personal knowledge base and user-approved memory.
- Voice conversation and push-to-talk.
- Daily briefing and user-configured summaries.
- Tasks, reminders, calendar connections and follow-up suggestions.
- Smart task lists, priorities, due dates and progress summaries.
- Universal command/search palette.
- Personal workspace, saved workspaces and reusable templates.
- Cross-device sync and notification preferences.
- Personal activity history and privacy controls.

## 3. Research Lab and Knowledge
- Web search orchestration across approved search providers.
- Deep research plans with multiple steps and progress.
- Source collection, citations, source metadata and traceable claims.
- Public URL reader, page extraction and page summarization.
- Fact comparison, source conflict detection and reliability indicators.
- Research projects, notes, highlights, references and collections.
- Academic paper and scientific article summarization.
- Literature review and citation-format assistance.
- Research question, hypothesis and outline organizer.
- PDF, document, spreadsheet, image and webpage analysis.
- Research report generation and export.
- Follow-up research based on prior project context.

## 4. Creation Studio — Writing
- General writing, rewriting, proofreading and tone transformation.
- Articles, blogs, essays, stories and long-form drafts.
- Email, letters, proposals, memos and professional documents.
- YouTube scripts, reels scripts, hooks and storyboards.
- Social captions, hashtags, descriptions and content calendars.
- SEO briefs, outlines, metadata and product descriptions.
- Resume, cover letter and portfolio text.
- Translation, grammar correction and multilingual writing.
- Brand voice, reusable writing styles and templates.
- Version history, draft autosave and export.

## 5. Image Studio
- Text-to-image generation through replaceable provider adapters.
- Image editing and guided variations.
- Image understanding, visual question answering and object/scene descriptions.
- OCR and text extraction from supported images.
- Screenshot, chart, diagram and sketch understanding.
- Image-to-prompt assistance.
- Background cleanup/removal where provider capability permits.
- Image enhancement and resizing where supported.
- Product image and social creative workflows.
- Generated asset library, metadata, ownership and export.
- Content safety, usage limits and provider-policy enforcement.

## 6. Video Studio
- Text-to-video and image-to-video where connected providers support them.
- Video prompt builder and storyboard planning.
- Script-to-scene breakdown.
- Video summarization and question answering.
- Speech transcription and subtitle generation.
- Scene/chapter detection where supported.
- Short-form content planning and clip suggestions.
- Video metadata, title and description assistance.
- Render job progress, retry, cancellation and asset library.
- Provider capability, duration, resolution and quota disclosure.

## 7. Voice and Audio Studio
- Speech-to-text and transcription.
- Text-to-speech and generated narration.
- Voice conversation and spoken responses.
- Audio summarization and key-point extraction.
- Speaker labels where supported and consented.
- Subtitle and transcript export.
- Language detection and translation workflows.
- Audio upload validation, retention and deletion controls.
- Clear consent and provider capability disclosures.

## 8. Documents, Files and Productivity
- Secure file upload, download, preview and ownership controls.
- File library, folders, tags, search, versioning and retention.
- PDF/document chat, summarization and question answering.
- OCR, extraction and structured data parsing.
- Document conversion and export.
- Document, report, proposal and presentation drafting.
- Spreadsheet/CSV reading, cleaning and analysis.
- Chart, graph, table and report generation.
- File comparison and change summaries.
- Project knowledge collections and retrieval.
- File-size/type limits, scanning strategy and safe processing.
- Export and deletion workflows.

## 9. Learning Hub and Education
- Personal AI tutor and guided learning paths.
- Beginner-to-advanced explanations and adjustable teaching style.
- Subject assistants: mathematics, statistics, physics, chemistry, computing and languages.
- Step-by-step problem explanation and worked examples.
- Notes from text, PDF, images and lectures.
- Chapter and lecture summaries.
- Flashcards, quizzes, practice sets and mock tests.
- Answer explanations and learning-gap analysis.
- Study timetable and progress tracking.
- Revision reminders and spaced-repetition support.
- Programming tutor and project-based learning.
- Language practice, vocabulary and pronunciation support.
- Course outline generation from user-provided material.
- Academic integrity controls that support learning rather than impersonating the learner.

## 10. Developer Studio and Git Workspace
- Code generation, explanation, debugging and refactoring.
- Code review, style suggestions and security-oriented review.
- Multi-file project workspace and project-aware context.
- Project scaffolding and documentation generation.
- API documentation and request helper.
- Unit/integration test generation and test result explanation.
- SQL and database schema assistance.
- Git repository browsing and permissioned Git operations.
- Build/deployment troubleshooting.
- Isolated, resource-limited code execution only; never execute arbitrary code in the main API process.
- Secret scanning and dependency-risk reporting.
- Diff preview, explicit approval and audit trail before repository writes.

## 11. AI Web and App Builder
- Prompt-to-website planning and starter project generation.
- Landing page and responsive UI generation.
- Component and design-system generation.
- Frontend/backend scaffolding and API contract drafting.
- Database schema and migration drafting.
- Android starter-project guidance and packaging workflow.
- Preview, validation, accessibility and responsive checks.
- Automated test suggestions and build diagnostics.
- GitHub integration with explicit repository/branch permissions.
- Deployment guidance and deployment status display.
- Generated code remains reviewable; no hidden publishing or destructive changes.

## 12. Business and Startup Studio
- Business idea exploration and feasibility checklist.
- Business plan, proposal and pitch outline generation.
- Market and competitor research with citations.
- Naming, positioning, value proposition and brand kit.
- Customer persona and journey drafting.
- Marketing and campaign planning.
- Product descriptions, catalog copy and FAQs.
- Customer support response drafts and knowledge base.
- Invoice, quotation and report templates.
- Sales, expense and operations spreadsheet analysis.
- Business dashboard and performance summaries.
- Human review for legal, tax, financial and contractual decisions.

## 13. Social Media Studio
- YouTube, Instagram and other platform content planning.
- Thumbnail, post, story and carousel creative briefs.
- Caption, hook, title, description and hashtag suggestions.
- Reels/short-video scripts and shot lists.
- Multi-platform content adaptation and resize planning.
- Publishing calendar and draft scheduling.
- Brand consistency and content checklist.
- Analytics import and performance summaries when connected.
- Campaign workspace, asset library and export.
- No automated posting without explicit account authorization and confirmation.

## 14. Data Intelligence and Analytics
- CSV, spreadsheet and supported database data analysis.
- Data cleaning, type detection and missing-value reports.
- Descriptive statistics and statistical explanation.
- Chart, graph, pivot and dashboard generation.
- SQL query drafting and explanation.
- Trend, anomaly and correlation exploration.
- Forecasting only with disclosed assumptions and limitations.
- Python/data-science workflow assistance.
- Machine-learning workflow and model evaluation guidance.
- Dataset documentation, data dictionary and report export.
- Sandboxed compute with quotas; protect uploaded data.

## 15. AI Agents and Automation Centre
- User-defined task plans and visible execution steps.
- Tool registry with typed inputs, outputs and permission scopes.
- Multi-step orchestration and task state management.
- Human approval gates for external, sensitive, costly or irreversible actions.
- Browser research and supported website workflows.
- Scheduled and conditional tasks.
- Monitoring, notifications and run summaries.
- Pause, cancel, retry, timeout and recovery controls.
- Idempotency, run history, audit log and per-user quotas.
- Workflow builder, triggers, actions and reusable templates.
- No credential harvesting, bypassing access controls or unapproved transactions.

## 16. Marketplace, Plugins and Integrations
- Discoverable AI tools, plugins, connectors and workflow templates.
- Provider and capability directory.
- Custom assistant and agent templates.
- Install/enable/disable controls with permission explanation.
- Developer submission and review workflow.
- Versioning, compatibility and security review.
- Ratings/feedback only when supported by trustworthy user data.
- Per-integration scopes, revocation and audit.
- No arbitrary third-party code execution in the primary application environment.

## 17. Finance and Personal/Business Analytics
- Budget and expense organization from user-provided/imported data.
- Expense categorization and summaries.
- Invoice and financial document analysis.
- Cash-flow and business report explanations.
- Financial literacy and concept explanations.
- Investment education and risk explanations.
- No autonomous financial transactions or personalized regulated advice by default.
- Clear disclaimers, data consent and secure handling for financial data.

## 18. Account, Teams and Platform
- Email and Google sign-in, verification and account recovery.
- Secure sessions, device/session management and sign-out everywhere.
- User profile, preferences, language and accessibility.
- Free/Premium plan display and entitlement status.
- Usage dashboard, quotas and notification preferences.
- Personal and team workspaces.
- Invitations, roles and permission scopes.
- Shared projects and collaboration where enabled.
- Help centre, feedback and support workflows.
- Admin console, feature flags and operational health dashboard.
- Web app and Android application shell, deep links and push notifications.

## 19. Plans, Billing and Entitlements
- Free and Premium plan definitions and transparent limits.
- Server-enforced feature and usage entitlements.
- Usage metering by model, task, storage and generation category.
- Subscription lifecycle, invoices and cancellation.
- Payment-provider adapter; MOOL AI does not store raw card details.
- Verified payment webhooks and idempotent processing.
- Refund/support workflow as required by provider and applicable law.
- Admin audit and reconciliation.
- Pricing, tax and legal review before launch.

## 20. Security, Privacy, Safety and Reliability
- Server-side secrets and environment validation.
- Authentication, authorization and tenant/user data isolation.
- Role-based access control and least-privilege permissions.
- Input validation, output handling and rate limiting.
- Secure file upload, type/size checks and malware-scanning strategy.
- Encryption in transit and managed encryption at rest.
- Audit logs for security-sensitive actions.
- User consent, privacy notice, retention and deletion policies.
- User data export and account deletion.
- Prompt-injection defenses and untrusted-content isolation.
- Tool allowlists, approval gates and sandbox boundaries.
- Abuse prevention, safety filters and incident response.
- Dependency scanning, automated tests, backups and restore drills.
- Monitoring, tracing, error reporting and service health checks.
- Accessibility, localization and data minimization.

## 21. Module status definitions

| Status | Meaning |
|---|---|
| Planned | Approved scope; not yet designed or implemented |
| Designing | UX, contracts or technical design in progress |
| Developing | Implementation in progress |
| Testing | Implemented; verification in progress |
| Live | Real integration, tests, security and user-facing verification passed |
| Disabled | Implemented or configured but intentionally unavailable |
| Blocked | Waiting on provider, credentials, legal review or dependency |

**Current status:** This catalogue is the approved scope. It does not mean the listed features are implemented. Existing repository code is an early UI foundation; live backend, authentication, database, AI provider connections, billing and Android delivery are not yet verified.

## 22. Dependency-aware delivery phases

| Phase | Work package | Depends on | Exit gate |
|---|---|---|---|
| 00 | Repository audit, baseline and product decisions | None | Existing source and deployment failure understood; baseline recorded |
| 01 | Monorepo structure, tooling, design system and responsive shell | 00 | Lint/typecheck/build and responsive UI pass |
| 02 | Shared contracts, API client, error/loading states and feature registry | 01 | Typed contracts and honest unavailable states verified |
| 03 | Backend foundation, configuration, health, logging and database migrations | 02 | API health, migrations and environment validation pass |
| 04 | Identity, sessions, profiles, roles and authorization | 03 | Authentication and cross-user isolation tests pass |
| 05 | Files, object storage, jobs, notifications and audit | 03, 04 | Ownership, upload validation, job retry and audit tests pass |
| 06 | AI gateway, provider adapters, model registry, streaming and metering | 03, 04, 05 | Live provider call, streaming, quota and failure tests pass |
| 07 | Core chat, memory controls, projects and personal assistant | 04, 05, 06 | Persistent multi-turn chat and user controls pass |
| 08 | Research Lab and knowledge retrieval | 05, 06, 07 | Source traceability and citation tests pass |
| 09 | Documents and productivity | 05, 06, 07 | File analysis, export and access tests pass |
| 10 | Writing, image, video and voice studios | 05, 06, 07 | Provider-specific capabilities and generation jobs pass |
| 11 | Learning Hub, Business Studio, Social Studio and Data Intelligence | 05, 06, 07, 08, 09, 10 as applicable | Module-specific accuracy, privacy and UX tests pass |
| 12 | Developer Studio and Web/App Builder | 04, 05, 06, isolated execution service | Sandbox, Git permissions and review/approval tests pass |
| 13 | Agent runtime, workflow builder and marketplace | 04, 05, 06, 08, 12 | Permission scopes, approvals, idempotency and audit pass |
| 14 | Teams, notifications, admin and support | 04, 05 | Role, tenant isolation and operational tests pass |
| 15 | Billing, entitlements and usage | 04, 06, 14 | Verified webhooks and server-side entitlement tests pass |
| 16 | Android packaging and release testing | 01, 02, 04, 07, 09, 10, 14 | Install/update/device/network/accessibility tests pass |
| 17 | Production hardening and release | All launch-critical phases | Security review, backups, monitoring and release checklist signed off |

## 23. Definition of Done

A feature can be marked Live only when:
- Its UI is connected to a real service or a clearly documented local capability.
- API contracts, validation, authorization and ownership checks exist.
- Loading, empty, success, error, timeout and retry states are covered.
- Unit and integration tests pass; end-to-end tests cover critical journeys.
- Secrets are not exposed in client bundles, commits or logs.
- Accessibility and supported screen sizes are checked.
- Usage, privacy, retention and provider limits are documented.
- The deployed build is verified on target platforms.
- Evidence and known limitations are recorded in the relevant module README.
