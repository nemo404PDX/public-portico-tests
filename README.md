# Portico service worker probe

This branch contains only a synthetic PWA fixture for testing the Portico runtime. It uses the project's own loopback origin. No external APIs, tracking, accounts, camera, microphone, or upload requests.

Import `https://github.com/nemo404PDX/public-portico-tests` in Portico and enter `service-workers` as the branch. Leave web root and entry at their defaults.

1. Open the project. Check secure context, service worker API, and registration.
2. Tap Register, then Recheck until the worker is activated and the page is controlled. The Asset row should report v1 / worker cache.
3. Tap Write sentinels once and then Reload. Cache Storage, localStorage, and IndexedDB should report seed-v1.
4. Return to the library and choose Edit → Reset service workers on this disposable project only. Reopen and verify registration is none, asset source is network, and all three sentinels remain.
5. Register again if desired. Do not use Clear website data unless you intend to delete this disposable project's sentinels.

The supplied `version-next.js` contains v2. To test stale worker behavior with a GitHub refresh, publish a later deliberate commit replacing `version.js` with the contents of `version-next.js`, refresh this same known test branch, then tap Update worker. This preserves the original project origin and avoids conflating re-import with refresh.
