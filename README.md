# Portico local request inspector probe

Synthetic same-origin requests only. Import this repository in Portico using the branch `request-inspector`, leave web root and entry HTML at their defaults, and open the project. The probe runs automatically and can be rerun with the button.

Expected results:
- GET present: HTTP 200, 45-byte JSON body.
- HEAD present: HTTP 200, zero body, advertised Content-Length 45.
- Missing: HTTP 404.
- Denied: HTTP 403 (credentials omitted).
- Unsupported: HTTP 405 (POST; the synthetic body must never appear in the request journal).
- Invalid path: HTTP 400 (hidden path).

Open Portal → Network inspector. Search `present.json` for GET and HEAD. Search 404, 403, 405 or 400 for the corresponding errors. Denied/invalid/unsupported paths are withheld. The synthetic query marker and POST body must not appear. Export visible to review only the selected rows as text or JSON; cancel sharing unless you deliberately want a local test artifact.

This is a loopback-only test, not a full browser network trace. Cache and worker responses or external requests may not reach the local server.
