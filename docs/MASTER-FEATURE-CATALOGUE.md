# MOOL AI — Final Master Feature Catalogue
Version: 1.0
Status: Approved scope baseline for implementation
Platform target: Responsive Web + Android
Product vision: Universal AI Command Center

> Scope rule: Every capability in this catalogue remains in the product scope. A feature is not complete merely because its screen or button exists. Provider availability, legal permissions, cost, safety, and technical feasibility must be validated before activation. Unsupported integrations must be labelled clearly rather than simulated.

## Product principles
1. One unified workspace for chat, research, creation, documents, coding, learning, business, analytics, and automation.
2. Modular architecture: features can be developed and deployed independently without breaking the core.
3. Provider-neutral AI gateway; secrets stay server-side.
4. User control over data, memory, connected apps, permissions, and billing.
5. Responsive web and native-feeling Android experience.
6. Honest capability states: Planned, In Progress, Beta, Live, Degraded, Retired.
7. Accessibility, privacy, security, observability, and tests are built into each module.
8. Every consequential external action requires explicit user approval.

## 24 feature categories

### 01. Universal AI Chat
- New chat, multiple conversations, local and cloud history.
- Streaming responses, stop, continue, regenerate, edit previous user messages.
- Copy, share, rename, pin, archive, delete, search, folders, export.
- Markdown, code blocks, tables, math, citations, attachments and previews.
- Conversation branching, temporary chats, feedback, suggested follow-ups.
- Long-context handling, chat restore, offline draft preservation.

### 02. Multi-model AI
- Provider-neutral gateway and adapters for approved providers.
- OpenAI, Anthropic Claude, Google Gemini, Groq-hosted and compatible open models, including GPT-OSS where available.
- MOOL Auto, Quick, Balanced, Deep Reasoning, Code and Vision modes.
- Manual model selection, routing, fallback, provider health, latency and cost tracking.
- Model capability registry, context limits, streaming, structured outputs and tool calling.
- Provider availability, model names and prices are verified at integration time; no model is promised without API access.

### 03. Memory and Personalization
- Conversation context, user preferences, project memory and saved instructions.
- User-visible memory summary, search, correction, update, export and deletion controls.
- Per-project isolation, retention settings and context selection.
- Explain when memory is used; respect temporary chat and privacy modes.

### 04. Web Search and Deep Research
- Live web search, URL reading, webpage and PDF extraction.
- Multi-source research plans, source comparison, citations and source links.
- Fact-checking, conflict and uncertainty reporting, date-aware research.
- Research reports, saved sources, history, export to document formats.
- Respect site access controls, robots/terms and provider limits.

### 05. Image Studio
- Text-to-image and image-to-image workflows.
- Editing, variations, enhancement, restoration, resize, expand and background/object tools where supported.
- Style and aspect-ratio controls, prompt helper, history, export and credit metering.
- Safety checks and rights-aware output handling.

### 06. Video Studio
- Text-to-video and image-to-video where supported by connected providers.
- Video understanding, summarization, transcription, scene detection and Q&A.
- Subtitle generation/translation, script-to-video workflow, title and description assistance.
- Render queue, progress, duration/resolution options, history and export.
- Clearly disclose provider, generation limits, estimated cost and availability.

### 07. Documents and File Studio
- Secure upload, file validation, preview, download and deletion.
- PDF reading, summarization, Q&A, creation and conversion.
- DOCX creation/reading, XLSX and CSV creation/analysis, PPTX generation/reading.
- OCR, scanned document extraction, table extraction and translation.
- Multiple-file analysis, comparison, search, export and private storage.
- File-size/type limits, malware scanning and retention controls.

### 08. Voice and Audio
- Speech-to-text, text-to-speech and live voice conversation where supported.
- Voice input/output, transcription, summarization, translation and audio Q&A.
- Language and voice settings, playback speed, accessibility and audio history.
- Microphone permissions, recording indicators and user-controlled retention.

### 09. Multilingual System
- Hindi, English, Hinglish and a long-term target of 100+ languages.
- Automatic language detection, translation, bilingual answers and language preference.
- Multilingual voice, documents, subtitles and UI localization.
- Per-language quality tests; support level disclosed accurately.

### 10. Learning and Education
- AI tutor, subject-wise explanations and step-by-step learning.
- Mathematics, science, programming and general study assistance.
- Quizzes, flashcards, revision notes, practice questions and study plans.
- Progress tracking, document-based learning and multilingual explanations.
- Age-appropriate educational safeguards.

### 11. Developer Studio
- Code generation, explanation, debugging, refactoring and optimization.
- HTML/CSS/JS, Python and additional languages as runtimes/providers permit.
- Editor, syntax highlighting, file explorer, preview and safe execution sandbox.
- Test generation, API/database assistance, README and deployment guidance.
- GitHub repository browsing, branch/commit/PR assistance and file editing with confirmation.

### 12. AI App and Website Builder
- Prompt-to-website/app, UI/component and code generation.
- Backend/API/database schema scaffolding and authentication templates.
- Preview, live editing, build logs, test feedback and error repair.
- Export, GitHub publish and deployment integrations with explicit approval.
- Version history, templates and reusable components.

### 13. Writing Studio
- Articles, blogs, essays, stories, reports, resumes and cover letters.
- Emails, formal letters, applications, proposals and scripts.
- Summarization, proofreading, grammar, rewriting, tone and reading-level controls.
- Translation, structured writing and document export.

### 14. Business and Marketing Studio
- Business planning, idea research and competitor/market analysis.
- Branding concepts, names, taglines and marketing plans.
- Product descriptions, proposals, reports, campaign planning and customer-support drafts.
- Business presentations and data-informed recommendations.

### 15. Social Media Studio
- Captions, hashtags, titles, descriptions, scripts and content ideas.
- Thumbnail concepts, carousel outlines, reels/shorts planning.
- Content calendars, platform adaptation, draft management and repurposing.
- Analytics integrations only with approved account permissions.

### 16. Data Analysis Studio
- CSV/XLSX upload, data cleaning and transformation.
- SQL assistance and natural-language-to-SQL with query preview/approval.
- Statistical analysis, trends, charts, dashboards and written reports.
- Spreadsheet formulas, dataset Q&A and exportable results.
- Sandboxed execution and sensitive-data controls.

### 17. Productivity Workspace
- Notes, tasks, to-do lists, reminders and calendar integrations.
- Meeting notes/summaries, project planning and daily/weekly plans.
- Saved prompts, favorites, recent activity, global search and workspace organization.
- Cross-device synchronization and notification preferences.

### 18. Agents and Automation
- Research, writing, coding, document and analytics agents.
- Multi-step workflows, triggers, schedules and visual workflow builder.
- Task state, progress, logs, retries, failure recovery and approval checkpoints.
- Agent permissions, quotas, cancellation and audit trail.
- Never perform consequential external actions without explicit user approval.

### 19. Integrations and Plugin Marketplace
- GitHub, Google services, calendar, cloud storage, email and approved external APIs.
- AI providers, search, image and video provider connectors.
- Custom tools, API connectors, plugin catalogue and permissions.
- Connect/disconnect controls, scopes, activity logs and integration health.
- No connector is represented as connected until authorization succeeds.

### 20. Projects and Team Workspace
- Projects, project instructions, files, chat and scoped memory.
- Project search, folders, archive, export and activity history.
- Shared workspace, team members, roles, permissions and collaboration.
- Versioning and cross-device sync.

### 21. Accounts and Authentication
- Guest mode, email, Google and mobile OTP sign-in where configured.
- Registration, verification, password recovery and secure logout.
- Profiles, sessions, device list, login history and account deletion.
- Data export, consent and privacy settings.
- Authentication provider and SMS costs/availability verified before launch.

### 22. Subscription and Credits
- Free plan with daily credits; paid plans with monthly credits.
- Annual subscription discount equivalent to two months, subject to final pricing.
- UPI payment integration, server-side payment verification and billing history.
- Credit ledger, per-feature/model cost, balance, usage limits and notifications.
- Failed or cancelled generation must not consume credits; reconcile uncertain provider outcomes.
- Upgrade/downgrade, cancellation, renewal, refund and payment failure flows.
- Exact plan pricing, credit quantities, rollover and taxes require a separate approved billing specification.

### 23. Admin and Platform Management
- Admin dashboard, user/role/plan/credit management.
- Provider/model configuration, usage analytics and system health.
- Job queues, error monitoring, feature flags and maintenance mode.
- Announcements, support tickets, abuse controls and audit logs.
- Least-privilege admin access and protected admin actions.

### 24. Android, Security and Platform Infrastructure
- Capacitor Android app, APK/AAB build and release signing.
- Android native Back integration; Home and Recent Apps remain OS-controlled.
- Three-button and gesture navigation compatibility.
- File picker, camera/microphone permissions, notifications, deep links and lifecycle handling.
- Secure storage, offline/error states and state restoration.
- API-key isolation, encryption in transit, authorization, rate limits and data isolation.
- Secure upload, backup/recovery, deletion, privacy policy and terms.
- CI/CD, unit/integration/E2E/security/performance tests, monitoring and release management.

## Universal platform capabilities
- Global search across chats, projects, files and tools.
- Universal command entry point and contextual tool routing.
- Shared design system, global settings, theme and language.
- Notifications, usage dashboard, help centre and support.
- Loading, empty, error, retry, offline and degraded-provider states.
- Accessibility, keyboard support, screen-reader semantics and responsive layouts.
- Feature flags and transparent status labels.

## Navigation contract (mandatory)
- Android Back: one press performs exactly one logical step backward.
- Priority: dismiss topmost modal/menu first, then nested screen, then prior route.
- Main screen: show an exit confirmation or safe exit behavior; never unexpectedly close on an ordinary inner-page back.
- Android Home and Recent Apps are controlled by Android OS and must retain native behavior.
- Support Android three-button and gesture navigation.
- Browser back/forward and URL state stay synchronized on web.
- Preserve drafts and appropriate screen state when backgrounded and restored.
- Each tab may preserve its own stack if the chosen navigation architecture supports it.
- Do not trap or override system navigation.

## Feature status vocabulary
- Planned: in scope, not implemented.
- In Progress: implementation underway.
- Partial: some working capability exists, but acceptance criteria are incomplete.
- Beta: implemented and being validated.
- Live: deployed and passed the relevant acceptance tests.
- Degraded: live but a dependency is unavailable.
- Retired: removed by an explicit product decision, with migration notes.

## Definition of Done
A feature is not Complete/Live until:
1. UX and responsive states exist.
2. Controls perform the advertised action.
3. Required API/backend/provider integration is real.
4. Data persistence and authorization work.
5. Loading, error, retry and cancellation paths work.
6. Unit/integration/E2E tests appropriate to the feature pass.
7. Mobile and desktop checks pass; Android native checks where relevant.
8. Security, privacy and permissions are reviewed.
9. Documentation and user-facing limitations are accurate.
10. Deployment is verified at the intended environment.

## Out of scope for automatic execution
- No secret/API key in browser code or repository.
- No external account, repository, publishing, payment or destructive action without user authorization.
- No claim that provider features work until the integration is tested.
