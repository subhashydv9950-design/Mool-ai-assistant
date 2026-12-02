# MOOL AI — Android and Web Navigation Specification
Version: 1.0
Status: Required implementation contract

## Scope
This specification defines how MOOL AI must behave with browser navigation and Android system navigation. It does not replace Android OS navigation controls.

## Android system controls
### Back
- A Back press must perform one logical step only.
- Priority order:
  1. Close the topmost open dialog, sheet, popover or menu.
  2. Close an open mobile sidebar/overlay.
  3. Navigate one step back in the current nested screen stack.
  4. Return to the previous top-level screen/tab according to the app navigation model.
  5. At the root screen, show an exit confirmation or use the platform-appropriate safe exit behavior.
- Do not pop multiple routes from a single press.
- Do not close the app unexpectedly while the user is inside a nested screen.
- Avoid double handling the same event by both browser history and Capacitor native handler.

### Home
- Home is owned by Android OS. MOOL AI must not intercept or emulate it.
- The app moves to background according to normal Android behavior.
- Save draft and navigation state safely before backgrounding when feasible.

### Recent Apps
- Recent Apps/app switcher is owned by Android OS.
- MOOL AI must not intercept or replace it.
- Returning to the app should restore the last safe screen and unsent draft where possible.

## Android navigation modes
- Support Android three-button navigation.
- Support Android gesture navigation.
- Respect system edge gestures and safe-area insets.
- Do not draw app controls over the system navigation area.
- Validate on supported Android versions and at least one physical device.

## Web navigation
- Use browser history and route state consistently.
- Browser Back and Forward must restore the correct screen.
- Direct links and refresh on supported routes must resolve safely.
- Route transitions must not create duplicate history entries for transient UI.
- Modal state should be handled before leaving its underlying route when appropriate.
- Preserve unsent draft and selected project context where appropriate.

## Navigation state model
Each route entry should carry:
- route identifier and parameters;
- originating route;
- scroll position when applicable;
- selected project/chat context;
- transient UI state only when safe to restore.

The navigation controller should expose a single source of truth for:
- navigate;
- replace;
- back;
- open/close modal;
- current route;
- route stack;
- restore state.

## Acceptance test matrix
| Scenario | Expected result |
|---|---|
| Open screen A, then screen B; press Back once | Return to A only |
| Open B, then nested detail C; press Back once | Return to B only |
| Open a dialog on C; press Back | Dialog closes; remain on C |
| Open mobile sidebar; press Back | Sidebar closes; remain on same route |
| Press Back at app root | Exit confirmation/safe platform behavior; no accidental multi-pop |
| Press Home | Android Home screen appears through OS behavior |
| Open Recent Apps | Android app switcher appears through OS behavior |
| Return from Recent Apps | Restore app safely |
| Use Android gesture Back | Same logical result as system Back |
| Browser Back/Forward | Route and visible screen stay synchronized |
| Refresh a supported nested web route | Correct route or safe fallback loads |
| Press Back repeatedly | Exactly one stack entry removed per press |

## Implementation notes
- Use Capacitor App plugin's backButton event for native Android integration.
- Ensure native event handling is registered only in the Android runtime.
- Keep Home and Recent Apps untouched.
- Web fallback uses the browser History API and popstate.
- Capacitor 8 dependencies and project configuration are being established. The existing JavaScript Back adapter is provisional until it uses the packaged App plugin bridge and is validated inside the generated Android shell.\n- The generated Android shell and plugin exposure must be confirmed before claiming native Back works on-device.
- Add automated browser tests and a physical-device checklist before marking this part complete.

## Status
Partially implemented on web: browser history tracks Home/chat routes and transient overlays; Back/Forward restores routes; route transitions replace transient-overlay entries with the destination route; saved chat routes fall back to Home if the chat no longer exists; unsent text/link/tool/mode drafts restore within the same tab session. Local file picker selections cannot be restored after reload due to browser security. Capacitor dependencies/configuration and Android generation commands are present. The official App plugin bridge is now loaded from a dedicated native-only ES module. The generated Android shell, native Back runtime behavior, OS Home/Recent Apps validation and full acceptance matrix remain pending. This document remains the acceptance contract for Development Part 03.
