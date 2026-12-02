# MOOL AI — Current Engineering Status

Last audited: 2026-12-02
Branch: main
Latest source changes: initial server-side MOOL text-mode registry added; CI result pending for the current main head.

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
- Android-only Capacitor App plugin bridge source; the preparation script bundles it into the generated `www/` assets for the Android WebView.
- Android Back plugin automatic handler is disabled so the app's custom Back handler can own the event.

## Not implemented or not verified

- Production AI provider credentials/deployment and live model responses; a first server-side API gateway foundation now exists, but no live provider is configured.
- User authentication, cloud chat sync, and database.
- Secure file storage and document processing.
- Live web research, image generation, video generation, voice services, and other provider-backed tools.
- Generated native `android/` project, successful Gradle APK build, signing, and release.
- Physical Android device validation of Back, Home, Recents, gesture navigation, and three-button navigation.
- Subscription, payment verification, and credit ledger.
- Admin, marketplace, agents, and production observability.
- Full browser end-to-end testing and accessibility audit.
- Live-site HTTP/runtime verification and deployed asset-to-commit identity.

## Backend API foundation\n\n- Added `server/api.mjs`, a dependency-free Node.js HTTP API with `/health`, `/v1/models`, and an OpenAI-compatible `/v1/chat/completions` endpoint.\n- Provider URL, API key, and model are read only from server environment variables; the browser cannot override the provider model.\n- Added origin allowlisting, bounded request/message validation, per-IP request throttling, a 30-second upstream timeout, non-cacheable responses, and sanitized provider errors.\n- If provider configuration is absent, chat returns an explicit `503 provider_not_configured`; it never fabricates an AI answer.\n- Added `npm run api:start` and `npm run api:dev`, plus automated API contract/security tests.\n- Added server-side model mapping for Auto, Quick, Balanced, Deep and Code; only configured modes appear in `/v1/models`. Non-Auto modes do not silently fall back. Vision is explicitly rejected until image-input support exists.\n- This remains an initial gateway slice, not production deployment: authentication, durable distributed rate limiting, usage metering, streaming, and provider-specific compatibility remain future work.\n\n## Navigation contract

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

- The mobile asset verification gate, initial API gateway and server-side text-mode registry are committed on `main`; query GitHub Actions for the latest head before treating CI as passed.
- GitHub Actions runs queried for this commit with event `push`: none returned.
- Combined commit status queried for this commit: no status checks returned.
- The mobile asset checker and CI configuration were added, but their first GitHub Actions execution is still pending.
- No claim is made that the latest Pages deployment, live website runtime, Android Gradle build, APK artifact, or physical-device behavior has passed.
