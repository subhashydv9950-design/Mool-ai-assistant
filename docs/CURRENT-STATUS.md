# MOOL AI — Current Engineering Status
Last audited: 2026-12-02
Branch: main

## Implemented or partially implemented
- Static web shell: index.html, styles.css, app.js, favicon.svg.
- Dark premium visual foundation and responsive layout baseline.
- Local chat interaction and browser localStorage history.
- New chat, history search and chat selection.
- Feature navigation selects a relevant prompt/tool; it does not execute the corresponding AI capability.
- Settings dialog, clear-local-history flow and share/copy fallback.
- Attachment picker and URL selection UI; no secure upload or file processing backend.
- Browser history navigation for Home/chat routes, Back/Forward restoration and history-aware transient overlays.
- Unsent text, selected links, tool and mode drafts persist in the current browser tab session and restore after reload.
- Master feature catalogue, 20-part roadmap, Android navigation contract and current-status record.
- package.json with zero-dependency check, test and build scripts.
- .gitignore and .env.example templates.
- Node.js repository contract tests.
- GitHub Actions quality workflow runs static checks, contract tests and static build verification.

## Not implemented or not verified
- Real AI backend and provider gateway.
- User authentication, cloud chat sync and database.
- Secure file storage and document processing.
- Live web research, image generation, video generation, voice services and other provider-backed tools.
- Capacitor 8 package/configuration groundwork is being added; the generated Android shell and native runtime integration are not yet created or device-tested.
- Android native package, signing and release.
- Subscription, UPI payment verification and credit ledger.
- Admin, marketplace, agents and production observability.
- Full browser E2E, accessibility audit and physical Android device testing.
- Live-site HTTP/runtime verification and deployed asset-to-commit identity remain unverified.

## Navigation limitations
- A provisional guarded Back adapter exists in the client. Its plugin bridge must be wired through the Capacitor runtime module and verified in the generated Android shell before it is considered functional.
- Android Home and Recent Apps remain OS-controlled and must not be intercepted.
- Browser security does not allow restoring file picker selections after reload; selected local files must be reselected.
- Draft text, selected links, tool and mode are stored in sessionStorage for the current tab session only; they are not cloud-synced.

## Verification boundary
The last fully verified source commit before the current native Back adapter update was `2f45f0fda8698adaf9a43061e96668da9ad3f8b8`.
- Quality workflow: success — [run 46931794760](https://github.com/subhashydv9950-design/Mool-ai-assistant/actions/runs/46931794760).
- Pages deployment: success — [run 46931791955](https://github.com/subhashydv9950-design/Mool-ai-assistant/actions/runs/46931791955).
- Live website rendering: unverified; deployment success is not treated as proof of runtime rendering.

## Part 03 follow-up implementation
- Route changes from an open transient overlay now replace that overlay history entry with the destination route, so Back returns to the previous route rather than reopening the overlay.
- Initial load restores the route and synchronizes visible overlay state.
- If a saved chat route refers to a chat that no longer exists, navigation safely falls back to Home.
- Unsent text, selected links, selected tool and mode are saved in per-tab session storage and restored after reload or page lifecycle changes.
- Browser E2E and physical Android validation remain pending.

\n## Native Android Back adapter (integration preparation)\n- Added an Android-runtime-only adapter for the Capacitor App plugin `backButton` event.\n- Back priority: close the topmost overlay; otherwise navigate one route back; at the root, ask for confirmation before calling the native exit method.\n- The adapter does not register in ordinary browsers and does not intercept Android Home or Recent Apps.\n- This is not yet a runnable Android app: Capacitor packages, `capacitor.config.*`, generated `android/` project and physical-device validation remain pending.\n
## Capacitor Android setup groundwork
- Added Capacitor 8 core, Android and App plugin dependencies plus the Capacitor CLI.
- Added `capacitor.config.json` with app ID `com.moolai.assistant`, app name `MOOL AI` and generated `www/` web directory.
- Added a deterministic preparation script and npm commands for Android platform add, sync and open.
- Generated `android/` and `www/` directories are ignored; Android source is generated locally by the Capacitor CLI.
- The official Capacitor App plugin bridge is loaded through a dedicated module and bundled with esbuild for the Android WebView; the ordinary GitHub Pages source uses a guarded dynamic import so it does not request native packages in a standard browser. Android project generation, Gradle build and physical-device Back/Home/Recents tests remain pending.

## Native Capacitor plugin bridge
- Replaced the legacy global `Capacitor.Plugins.App` lookup with the official `@capacitor/core` and `@capacitor/app` module imports in `native-back.js`.
- The module registers only on Android and delegates Back events to the existing navigation handler; normal browser execution does not load the plugin imports.
- The native module is included in the generated `www/` bundle.
- A manual GitHub Actions Android debug-build workflow is available; it must pass before an APK is considered built.

- Android Back plugin configuration disables the plugin's automatic default handler so MOOL's navigation contract can own Back behavior.
