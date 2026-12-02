# MOOL AI — Security and Privacy Baseline

## Data classification
- Public: published help pages and public marketing content.
- User content: prompts, chats, uploads, generated files and project data.
- Sensitive: credentials, session tokens, financial documents, private business data and security events.
- Secrets: provider keys, database credentials, signing keys and payment webhook secrets.

## Mandatory controls
- Secrets live in server-side secret management only; never in frontend bundles or Git.
- Authenticate and authorize every private API operation; scope records to the authenticated user/workspace.
- Validate request bodies, query parameters, file metadata and provider webhook signatures.
- Use private object storage and short-lived signed URLs.
- Rate-limit authentication, generation, search, uploads and agent tools.
- Redact tokens, prompts and sensitive document content from logs by default.
- Encrypt transport; use managed encryption at rest and least-privilege database roles.
- Treat user uploads, retrieved pages, tool outputs and marketplace metadata as untrusted input.
- Separate tool permissions from model instructions; require approvals for consequential external actions.
- Run generated code in disposable, resource-limited sandboxes with no default secrets or network access.
- Maintain audit events for permission changes, exports, deletions, repository writes, billing and admin actions.
- Provide clear memory controls, data export, retention and account deletion workflows.
- Define incident response, backup restoration and vulnerability handling before launch.

## Privacy design questions to resolve
- Which data is stored, why, for how long and in which region?
- Which AI providers receive prompts or files, and what are their retention/training terms?
- What user consent is required for memory, voice, analytics and external integrations?
- How can users export and delete their data, including derived indexes and backups?
- Which admin/support roles can access user content, and under what audited process?

## Release blocker
No production release until the data map, provider terms, privacy notice, retention/deletion behavior, access controls and security review are approved.
