# Security and Privacy Baseline

## Trust boundaries
Browsers and Android clients are untrusted. Treat prompts, uploaded files, retrieved webpages, model outputs, webhooks and third-party tool results as untrusted data. Secrets and privileged operations stay on the server.

## Required controls
- TLS in transit; encryption at rest for databases, backups and object storage.
- Strong authentication, secure/HttpOnly/SameSite cookies where applicable, session rotation, revocation and step-up verification for sensitive actions.
- Server-side tenant authorization on every read/write; database constraints and row-level security as defense in depth.
- Schema validation, output encoding, CSRF protection where cookie auth is used, strict CORS, security headers and safe error responses.
- Per-account, tenant, IP, provider and endpoint rate/concurrency limits; request/file size caps.
- Secret manager and rotation; no credentials in frontend bundles, logs, test fixtures or Git history.
- Signed webhooks, timestamp/replay checks, idempotency keys and server-side payment verification.
- Private file buckets, short-lived signed URLs, MIME sniffing, malware scanning, archive-bomb limits and isolated processing.
- Tool allowlists, scoped credentials, least privilege, approval gates and audit trails for external side effects.
- Prompt-injection defenses: retrieved content cannot override system policy; tool inputs are validated independently.
- Data minimization, consent, retention schedules, export/deletion workflow and documented subprocessors.
- Dependency scanning, secret scanning, code review, backup restore tests and incident response.

## AI-specific safeguards
- Separate instructions from untrusted retrieved/user content.
- Validate tool arguments with strict schemas and authorize each tool call independently.
- Never allow model-generated tenant IDs, prices, credit balances or roles to become authoritative.
- Require explicit confirmation for purchases, sending messages, publishing, deletion and other consequential external actions.
- Bound token budgets, execution time, recursion, tool calls and provider spend.
- Record safe usage metadata without logging sensitive prompt/file contents by default.

## Privacy and retention
Before launch, publish clear privacy terms, purposes, retention windows, deletion behavior, data export format, training/data-use disclosures and subprocessors. Do not promise end-to-end encryption or zero retention unless the complete system design and vendor contracts prove it.

## Verification
Threat model before external launch; automated SAST/dependency/secret checks in CI; tenant-isolation and authorization tests; periodic penetration testing; restore drills; incident response exercises. Findings must be tracked to closure.
