# Testing and Release Strategy

## Quality pyramid

1. **Static:** TypeScript strict mode, ESLint, dependency/secret scanning.
2. **Unit:** pure domain logic, schema validation, reducers and component behavior.
3. **Integration:** API + database + queue + object storage adapters using isolated test resources.
4. **Contract:** OpenAPI/provider/webhook contract tests and backward-compatibility checks.
5. **End-to-end:** Playwright browser flows; Android device/emulator flows for native capabilities.
6. **Security:** tenant isolation, authorization, injection, SSRF, file handling, session and webhook replay.
7. **Performance:** baseline, ramp, spike, soak, saturation and dependency-failure tests.

## Every pull request
- Install from lockfile.
- Run lint, typecheck, unit tests and production build.
- Run changed-module integration/contract tests.
- Scan dependencies and secrets.
- Review accessibility, mobile layout, error/empty/loading states and telemetry.
- Require review for schema, auth, billing, security and infrastructure changes.

## Load test plan
Do not advertise a supported user count until the workload model and target infrastructure are defined. Measure:
- request rate and concurrent sessions by endpoint class;
- p50/p95/p99 latency and error rate;
- API CPU/memory/event-loop lag;
- database pool wait, query latency, locks and connection saturation;
- queue depth, wait time, retry and dead-letter rates;
- provider latency, throttling, spend and circuit-breaker activity;
- cache hit ratio, object storage throughput and egress.

Test realistic mixes of chat streaming, short reads/writes, file uploads, research jobs and media jobs. Start with baseline, ramp gradually, spike, soak, and dependency-failure scenarios. Establish abort thresholds and avoid testing against real users or unapproved paid provider accounts.

## Release gates
- All critical/high security findings closed or formally accepted with mitigation.
- Migrations and backup restore verified.
- SLOs, alerts, dashboards, on-call owner and incident runbooks ready.
- Rate limits, quotas, spend caps and provider fallback configured.
- Staged rollout with rollback tested.
- Browser and supported Android device matrix passed.
- Privacy policy, terms, support and data deletion/export flows ready.

A successful frontend build is not production readiness. A passing load test only applies to the tested build, workload, region and infrastructure configuration.
