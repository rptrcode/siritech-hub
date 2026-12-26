# Troubleshooting Guide — SiriTech (`siritech.cc`)

Documenting verified issues and root causes in `Symptoms → Root Cause → Fix → Prevention/Verification` format.

## Opening `index.html` Directly via `file://` Fails to Load Apps

- **Symptoms:** Opening `index.html` straight from the file manager shows *"Unable to load `data/apps.json`"* and a browser CORS error in DevTools.
- **Root Cause:** Browsers block `fetch("data/apps.json")` and ES module imports across `file://` origins for security.
- **Fix ([`README.md`](README.md)):** Serve the repository over local HTTP during development (`python3 -m http.server 8088`) and over HTTPS via Caddy in production (`deploy/Caddyfile.example`).
- **Prevention / Verification:** Always preview locally at `http://localhost:8088` and verify zero console errors in DevTools.
