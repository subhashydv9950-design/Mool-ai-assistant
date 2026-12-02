# MOOL AI — Testing and Release Plan

## Test layers
1. Static: formatting, lint, TypeScript strict checks, dependency and secret scanning.
2. Unit: schemas, services, routing, usage calculations and state transitions.
3. Integration: API + database + storage + queue + provider adapters using test credentials.
4. End-to-end: sign-in, chat, upload, research, generation, export, approvals and account controls.
5. Security: authorization, cross-user access, rate limits, injection, upload handling, webhook signatures and sandbox boundaries.
6. UX: keyboard navigation, screen readers, narrow Android screens, loading/error/empty states and localization.
7. Operational: health, logs, alerts, backup restore, queue recovery and rollback.

## Required release gates
- Clean dependency install and reproducible lockfile.
- Lint, typecheck, unit and integration tests pass.
- Production build succeeds.
- No exposed secrets or critical dependency vulnerabilities.
- All private resources enforce user/workspace authorization.
- Real enabled features have provider and quota disclosures.
- No mock responses presented as live AI.
- Critical end-to-end flows pass on web and Android target devices.
- Privacy notice, retention, export and deletion behavior reviewed.
- Staging deployment verified before production.
- Monitoring, backup, restore and rollback procedures tested.

## Feature acceptance record
Record date, commit, environment, tester, device/browser, steps, expected result, actual result, evidence link and known issues. A green CI run alone does not prove the deployed application works in a real browser.
