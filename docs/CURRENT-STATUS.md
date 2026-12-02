# MOOL AI — Current Engineering Status

Last audited: 2026-12-02
Branch: main
Latest source changes: repository-wide audit fixes for API rate limiting, provider responses, local environment loading, and bounded frontend chat requests.

## Implemented in the repository

- Static web shell: `index.html`, `styles.css`, `app.js`, and `favicon.svg`.
- Dark premium visual foundation and responsive layout baseline.
- Browser-local chat interaction, history, search, and chat selection.
- Feature navigation selects a relevant prompt/tool; it does not execute the corresponding AI capability.
- Settings dialog, clear-local-history flow, and share/copy fallback.
- Attachment picker and URL selection UI; no secure upload or file-processing backend.
- Browser history navigation for Home/chat routes, Back/Forward restoration, and history-aware transient overlays.
- Unsent text, selected links, tool, and mode drafts persist in the current browser tab session and restore after reload.
- Master feature catalogue, 20-part roadmap, Android navigation contract, and engineering status record.
- Node.js static checks, repository contract tests, and API gateway security/contract tests.
- Static CI prepares Capacitor web assets and verifies copied files plus the bundled native Back bridge on every main push and pull request.
- GitHub Actions workflows for static quality and a manually triggered Android debug build.
- Capacitor 8 dependencies, configuration, Android preparation script, and npm commands.
- Android-only Capacitor App plugin bridge source; the preparation script bundles it into generated `www/` assets for the Android WebView.
- Android Back plugin automatic handler is disabled so the app's custom Back handler can own the event.
- Initial Node.js HTTP API with health, model discovery, and OpenAI-compatible chat-completions routes; direct API requests now enforce JSON content type and the server validates PORT, supports container health checks, and handles SIGTERM/SIGINT shutdown.
- Minimal Node 22 Docker image definition using the unprivileged Node user; no deployment has been performed.
- Server-side MOOL model registry for Auto, Quick, Balanced, Deep and Code; only configured modes are discoverable.\n- Each text mode can route to its own OpenAI-compatible provider endpoint and server-side API key, or use shared provider credentials.
- API validates messages, applies origin allowlisting, request-size limits, bounded HTTP header/request/keep-alive timeouts, strict JSON media-type validation, bounded in-memory per-IP rate-limit bucket storage, a 1 MiB provider-response cap, redirect rejection, upstream timeout, and sanitized provider errors.
- Provider URLs, API keys and model IDs are server-side environment settings; client-supplied raw model IDs are ignored. Provider URLs are validated and remote endpoints require HTTPS.
- Explicit error responses are used when provider/mode configuration is missing; no fake AI answers are generated.

## Not implemented or not verified

- Production AI provider credentials/deployment and live model responses.
- Browser chat-to-backend adapter now calls the configured API for text-only conversations; real responses still require a deployed API URL, matching CORS allowlist, and configured provider credentials. File uploads and link reading remain disconnected.
- Native provider-specific adapters beyond the initial OpenAI-compatible HTTP contract.
- Actual model ID availability and pricing verification against official provider documentation.
- MOOL Vision image-input handling.
- Authentication, authorization, cloud chat sync, and database.
- Durable distributed rate limiting, usage metering, credit ledger, streaming, retries and fallback routing.
- Secure file storage and document processing.
- Live web research, image generation, video generation, voice services, and other provider-backed tools.
- Generated native `android/` project, successful Gradle APK build, signing, and release.
- Physical Android device validation of Back, Home, Recents, gesture navigation, and three-button navigation.
- Subscription, payment verification, admin, marketplace, agents, and production observability.
- Full browser end-to-end testing and accessibility audit.
- Live-site HTTP/runtime verification and deployed asset-to-commit identity.

## Frontend API connection

- `config.js` is a public, credential-free browser configuration file. Set `window.MOOL_CONFIG.apiBaseUrl` to the deployed API base URL (HTTPS required for remote hosts); leave it empty to keep local-only behavior.
- The browser sends the selected MOOL mode and a bounded recent text history (up to 40 messages and 28 KiB) to `POST /v1/chat/completions`; individual composer messages are limited to 12,000 characters. Provider model IDs and API keys remain server-side.
- Configure the API server `ALLOWED_ORIGINS` to include the exact published Pages origin and any local development origin. Do not use a wildcard for a production API.
- File uploads and link-content retrieval are deliberately blocked in the composer until secure server-side upload and retrieval are implemented.
- The adapter is non-streaming and depends on a deployed, reachable API. No production endpoint or live provider response has been verified.

## Backend API foundation

- Entry point: `server/api.mjs`.
- Routes: `GET /health`, `GET /v1/models`, and `POST /v1/chat/completions`.
- Start locally with `npm run api:start`; development watch mode: `npm run api:dev`. Both scripts load an optional local `.env` file with Node's `--env-file-if-exists` option.
- Configure `AI_PROVIDER_BASE_URL`, `AI_PROVIDER_API_KEY`, and `AI_PROVIDER_MODEL` for Auto on the server.
- Optional text-mode model mappings: `MOOL_MODEL_QUICK`, `MOOL_MODEL_BALANCED`, `MOOL_MODEL_DEEP`, and `MOOL_MODEL_CODE`. Each mode can override shared provider settings with its own `MOOL_*_PROVIDER_BASE_URL` and `MOOL_*_PROVIDER_API_KEY` variables.
- Non-Auto modes do not silently fall back to Auto. Vision requests are explicitly rejected until image payload support is implemented.
- This is an initial development gateway, not a production deployment. Authentication, durable quotas, usage metering, streaming, production provider adapters and deployment hardening remain necessary.

## Navigation contract

- Back priority: close the topmost transient overlay first; otherwise navigate one route back; at the root, show a safe exit confirmation before invoking native exit.
- Android Home and Recent Apps remain OS-controlled and must not be intercepted.
- Browser Back/Forward is synchronized with app route and transient overlay state.
- Draft text, selected links, tool, and mode use per-tab `sessionStorage`; they are not cloud-synced.
- Browser security prevents restoring file-picker selections after reload; users must reselect local files.
- Native Back integration is implemented as source/configuration groundwork but still requires a generated Android build and physical-device verification.

## Android build workflow

The manual workflow is `.github/workflows/android-debug.yml`. It installs dependencies, runs repository tests and static checks, prepares web assets, generates the Android project with Capacitor, syncs plugins, builds a debug APK, and uploads the APK as a seven-day artifact.

To run it: open the repository's Actions tab, select **MOOL AI Android debug build**, choose **Run workflow**, and wait for the job and artifact to finish. A configured workflow is not proof that an APK has been built; no successful run or APK artifact is verified for the latest audited commit yet.

## Latest verification boundary

- A repository-wide source audit found and corrected a recursive rate-limiter initialization defect before treating the API as usable. The corrected implementation now owns its bucket map and is wired into the API server.
- Provider responses are restricted to exact JSON media types, capped at 1 MiB, and fetched without following redirects; regression tests cover these boundaries.
- Frontend requests now include at most the latest 40 messages and 28 KiB of serialized content; the composer limits each message to 12,000 characters. The asset cache version was refreshed after the frontend change.
- Local API scripts now load `.env` consistently; the README setup instructions were corrected.
- CI must still execute the tests on this audited source head to verify runtime behavior.

- API gateway and model-mode tests have been added to the repository test suite.
- The static-quality workflow now supports manual `workflow_dispatch`, but no Actions run or combined status is available for the current audited source head yet.
- Do not treat the new tests or mobile asset gate as passed until CI reports success.
- No claim is made that the latest Pages deployment, live website runtime, Android Gradle build, APK artifact, or physical-device behavior has passed.

## Part-by-part execution tracking

The detailed execution ledger is maintained in [WORK-PARTS-TRACKER.md](./WORK-PARTS-TRACKER.md). It records the active part, completed work, pending work, commits, verification results, and blockers. Current active work is **Part 01B — CI verification of the audited source**. Do not begin major feature expansion until the required foundation checks are run and reviewed.
