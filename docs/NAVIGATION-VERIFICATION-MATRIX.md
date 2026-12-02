# MOOL AI — Navigation Verification Matrix

Status: source audit documented; browser and physical-device execution pending.

This matrix records expected navigation behavior from the current frontend and Capacitor bridge. A listed expectation is not evidence that a browser or device test has passed.

## Browser navigation

| ID | Scenario | Expected result | Verification |
|---|---|---|---|
| WEB-01 | Load the app with no saved history state | A home route is installed with no open overlays. | Pending browser test |
| WEB-02 | Open a saved conversation | The conversation becomes active and the route state stores its chat ID. | Pending browser test |
| WEB-03 | Press browser Back from a conversation | The previous route is restored; the conversation view is no longer active. | Pending browser test |
| WEB-04 | Press browser Forward after WEB-03 | The same conversation is restored if it still exists in local history. | Pending browser test |
| WEB-05 | Open Tools, then press Back | Tools closes before the route changes. | Pending browser test |
| WEB-06 | Open Attach, then press Back | Attach menu closes before the route changes. | Pending browser test |
| WEB-07 | Open Settings, then press Back or Escape | The dialog closes and the prior route remains. | Pending browser test |
| WEB-08 | Open Settings while another overlay is open | Existing overlays are cleared before Settings opens; no stale overlay remains. | Pending browser test |
| WEB-09 | Reload while viewing a saved chat | The route is restored only if the chat still exists in local browser storage. | Pending browser test |
| WEB-10 | Type a draft, then reload the same tab | Text, selected links, tool and mode are restored from session storage; browser File objects are not persisted. | Pending browser test |
| WEB-11 | Delete the active chat | The app returns to Home and the deleted chat is removed from local history. | Pending browser test |
| WEB-12 | Use Ctrl/Cmd+K | A new chat is started and the composer receives focus. | Pending browser test |

## Android system navigation

| ID | Scenario | Expected result | Verification |
|---|---|---|---|
| AND-01 | Android Back while a menu/sidebar/dialog overlay is open | Only the topmost overlay closes. | Pending physical-device test |
| AND-02 | Android Back from a nested conversation | Return to Home without exiting the app. | Pending physical-device test |
| AND-03 | Android Back at Home | Show the app's exit confirmation; exit only after confirmation. | Pending physical-device test |
| AND-04 | Android Home or Recents | Android OS handles the action; app does not intercept it. | Pending physical-device test |
| AND-05 | Gesture navigation and three-button navigation | Both invoke the same single-step Back behavior. | Pending physical-device test |
| AND-06 | Capacitor App plugin unavailable or listener registration fails | App remains usable and shows a navigation initialization status message. | Pending physical-device test |

## Current source observations

- Browser route and transient overlay state are stored under the `__moolAI` history-state key.
- The `popstate` handler synchronizes overlays and restores the active route.
- Draft text, links, selected tool and mode use per-tab `sessionStorage`; File objects are intentionally not persisted.
- The Android bridge registers Capacitor's `App.addListener("backButton", ...)` only on Android.
- The Android handler prioritizes overlays, then nested routes, then a root exit confirmation.
- The current project has no verified browser automation run or physical Android navigation run for this matrix.

## Exit criteria

Do not mark navigation verification complete until WEB-01–WEB-12 have been exercised in a real browser and AND-01–AND-06 have been exercised on a physical Android device. Record browser/device, OS version, viewport, result, and any defect/fix commit for each failed case.
