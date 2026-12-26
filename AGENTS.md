# AGENTS.md — SiriTech (`siritech.cc`)

Project-specific guidelines for agents working in `/home/sptr/code/siritech`.

## Development Stage & Compatibility

- **Active Pre-Release Development:** Update `data/apps.json`, styles, and JS modules cleanly together without backward-compatibility shims.
- **Zero-Build Frontend:** Keep the portal strictly zero-build (plain HTML, CSS, and native ES Modules). Do not introduce Node/npm bundlers or heavy frameworks unless explicitly requested.

## Architecture & Module Conventions

- **Single Source of Truth (`data/apps.json`):** Never hardcode individual app cards, categories, or screenshots in `index.html` or JS files. All app metadata, URLs, descriptions, highlights, and screenshot entries must live in `data/apps.json`.
- **Per-App Asset Organization:** Store each app's icon and screenshots under `assets/apps/<app-id>/` and brand assets under `assets/brand/`.
- **Clean JS Separation:**
  - `js/app.js` owns state, catalog fetching, theme persistence, filtering, and modal/lightbox lifecycle.
  - `js/render.js` owns pure DOM rendering with HTML escaping (`escapeHtml`) for all catalog fields.
- **Bilingual Typography:** Preserve clean rendering for both English and Kannada (`Noto Sans Kannada` fallback).

## Verification Checklist

Before committing changes:
1. Validate `data/apps.json` is valid JSON and every `icon` and `screenshots[].src` path exists on disk.
2. Run JS syntax checks (`node --check js/app.js js/render.js` when Node is available).
3. Verify over a local HTTP server (`python3 -m http.server`) that desktop and mobile layouts, search/filters, modal, and lightbox work with zero console errors.

## Key Documents

- [README.md](README.md) — Overview, quick start, and documentation index
- [docs/roadmap.md](docs/roadmap.md) — Delivery phases and exit checks
- [docs/features.md](docs/features.md) — Master committed feature catalog
- [docs/ideas.md](docs/ideas.md) — Future ideas & parking lot
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) — Known issues and verified fixes
