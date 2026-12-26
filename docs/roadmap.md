# Roadmap — SiriTech (`siritech.cc`)

## Target Architecture Components

| Component | Location | Responsibility |
| --- | --- | --- |
| **Static Shell** | `index.html`, `css/styles.css` | Responsive layout, Dark/Light themes, Kannada/English typography, modal & lightbox scaffolding |
| **Catalog Engine** | `js/app.js`, `js/render.js` | Loads `data/apps.json`, handles search, category/app filters, detail modal, and keyboard-navigable lightbox |
| **App Catalog** | `data/apps.json` | Single source of truth for all hosted `*.siritech.cc` apps, descriptions, highlights, and screenshots |
| **Visual Assets** | `assets/brand/`, `assets/apps/<id>/` | SiriTech brand logo, per-app icons, and real/preview screenshots |
| **Hosting Config** | `deploy/Caddyfile.example` | Static `file_server` deployment config for OCI Caddy |

---

## Delivery Phases

### Phase 0 — Foundation & Documentation (`Done`)
- Repository scaffold, `.gitignore`, standardized project documentation (`README.md`, `AGENTS.md`, `docs/roadmap.md`, `docs/features.md`, `docs/ideas.md`, `TROUBLESHOOTING.md`).
- **Exit checks:**
  - All core docs linked from `README.md`.
  - Clean local Git repository initialized.

### Phase 1 — Core Showcase, Gallery & Lightbox (`Done`)
- Declarative `data/apps.json` populated for **Taranga**, **Smruthi**, **Nidhi**, and **Vaani**.
- Searchable, category-filterable showcase grid with Kannada/English titles, platform chips, and direct launch links.
- Per-app detail modal with multi-screenshot switcher + global **Screenshots & Gallery** section with fullscreen keyboard-navigable lightbox.
- Persistent Dark/Light theme toggle.
- **Exit checks:**
  - `data/apps.json` validates cleanly and every referenced asset exists on disk.
  - Zero JS/console errors when served locally over HTTP.
  - Desktop & mobile layouts visually verified.

### Phase 2 — Real Screenshots & Production Deployment (`Planned`)
- Replace initial SVG UI preview mockups with live captured WebP/PNG screenshots for Taranga, Smruthi, Nidhi, and Vaani as their UIs stabilize.
- Deploy to OCI Caddy at `https://siritech.cc` using `deploy/Caddyfile.example`.
- **Exit checks:**
  - `https://siritech.cc` serves over HTTPS with all images loading cleanly.
  - Adding a new app entry to `data/apps.json` renders live without touching HTML/JS.

---

## References

- [README.md](../README.md)
- [docs/features.md](features.md)
- [docs/ideas.md](ideas.md)
