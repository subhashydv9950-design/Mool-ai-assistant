# MOOL AI — Master Feature Catalogue

**Product:** MOOL AI Assistant  
**Platforms:** Responsive Web + Android  
**Plans:** Free + Premium  
**Principle:** One unified AI workspace, built in independently testable modules.

## 1. Core assistant
- Multi-turn chat, conversation history, rename/archive/delete
- Model selection, system instructions, regenerate, edit and branch responses
- Streaming responses, stop generation, copy/share/export
- File and image understanding; multilingual Hindi/English support
- Context controls, saved prompts and reusable workspaces

## 2. Research and knowledge
- Multi-source web research with citations and source list
- Open and read public links supplied by the user
- Search result summaries, fact comparison and follow-up research
- PDF, document and webpage analysis; source export
- Research projects, notes and knowledge collections

## 3. Creation studio
- Image generation and image editing
- Video generation, storyboard and prompt builder
- Voice generation, speech-to-text and transcription
- Writing studio: posts, captions, scripts, email and long-form drafts
- Brand kits, reusable styles and creative history

## 4. Productivity and files
- PDF and document chat, summarization and extraction
- File conversion and structured data extraction
- Spreadsheet analysis, charts and reports
- Presentation and document drafting
- Upload library, folders, search, version and export controls

## 5. Developer tools
- Code generation, explanation, debugging and refactoring
- Multi-file project workspace and code review
- API documentation helper and test generation
- Safe code execution only in an isolated backend environment
- Git integration as a separately permissioned connector

## 6. Agents and automation
- Task agents with explicit plans and progress
- Multi-step workflows, tool routing and approvals
- Scheduled tasks and monitored tasks
- Browser research and form workflows with confirmation gates
- Run history, audit trail, pause, cancel and retry

## 7. Platform and account
- Email/Google sign-in, secure sessions and account recovery
- User profile, preferences, language and accessibility
- Responsive web app and Android app shell
- Notifications, usage dashboard and support centre
- Admin console, feature flags and operational health

## 8. Plans, billing and limits
- Free plan with clearly disclosed usage limits
- Premium plan with transparent feature/usage entitlements
- Secure payment-provider integration; no card data stored by MOOL
- Usage metering, invoices, cancellation and entitlement checks

## 9. Security, privacy and reliability
- Server-side secrets only; no provider keys in frontend
- Authentication, authorization and per-user data isolation
- Input validation, rate limits, abuse controls and safe upload handling
- Encryption in transit and at rest through managed infrastructure
- Data export/deletion controls, retention policy and audit logs
- Automated tests, dependency checks, error monitoring and backups

## 10. Delivery phases and status

| Phase | Scope | Status |
|---|---|---|
| 01 | Repository foundation, responsive dashboard, module catalogue | In progress — initial source committed |
| 02 | UI system, navigation, chat history and interaction states | Planned |
| 03 | Backend API, database and authentication | Planned |
| 04 | Secure AI gateway and model/provider routing | Planned |
| 05 | Research, citations and public-link reader | Planned |
| 06 | Documents, file library and analysis | Planned |
| 07 | Image, video and voice integrations | Planned |
| 08 | Code workspace and developer tools | Planned |
| 09 | Agents, workflows and automation | Planned |
| 10 | Free/Premium entitlements, billing and usage | Planned |
| 11 | Android packaging and device testing | Planned |
| 12 | Security review, automated tests and production deployment | Planned |

## Implementation rules
1. A module is not complete until implemented, tested and verified.
2. Never expose API keys or privileged credentials in browser code or Git history.
3. Keep each module isolated behind typed interfaces and feature flags.
4. Prefer accessible, responsive UI; avoid unintended page overflow and overlapping controls.
5. Record known limitations and test results in the project documentation.
