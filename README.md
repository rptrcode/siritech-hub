# SiriTech (`siritech.cc`) — App Showcase & Portal

A zero-build, static showcase website for **`siritech.cc`** that highlights every self-hosted application in the SiriTech suite—with descriptions, direct subdomain launch links, search/category filtering, per-app detail modals, and an interactive screenshot gallery & lightbox.

## Hosted Applications

| App | Kannada | Domain | Category |
| --- | --- | --- | --- |
| **Taranga** | ತರಂಗ | [`taranga.siritech.cc`](https://taranga.siritech.cc) | Media & Audio |
| **Smruthi** | ಸ್ಮೃತಿ | [`smruthi.siritech.cc`](https://smruthi.siritech.cc) | Personal & Productivity |
| **Nidhi** | ನಿಧಿ | [`nidhi.siritech.cc`](https://nidhi.siritech.cc) | Finance |
| **Vaani** | ವಾಣಿ | [`vaani.siritech.cc`](https://vaani.siritech.cc) | Smart Home |
| **Pustaka Mane** | ಪುಸ್ತಕ ಮನೆ | [`pustaka.siritech.cc`](https://pustaka.siritech.cc) | Reading & Library |
| **Inchara Tunes** | ಇಂಚರ | [`inchara.siritech.cc`](https://inchara.siritech.cc) | Media & Audio |

## Architecture Overview & Status

- **Frontend (`index.html`, `css/styles.css`, `js/app.js`, `js/render.js`, `js/i18n.js`):** Zero-build HTML, CSS, and native ES Modules with **Kannada (`ಕನ್ನಡ`) as the default language**, a top-bar **`ಕನ್ನಡ / EN`** switcher, and persistent Dark/Light theme switching (`Inter` + `Noto Sans Kannada`).
- **Declarative App Catalog (`data/apps.json`):** Single source of truth with bilingual `{ "kn": "...", "en": "..." }` fields driving the hero stats, showcase cards, category filters, app modals, and screenshot gallery.
- **Visual Assets (`assets/brand/`, `assets/apps/<id>/`):** App icons and screenshots/previews organized per app slug.
- **Deployment (`deploy/oci/Siritech.Caddyfile`, `scripts/deploy_oci.sh`):** Static `file_server` deployed to `colorcode-vm:/var/www/siritech` and served by OCI Caddy at `https://siritech.cc` (with `www.siritech.cc` redirect).
- **Development Status:** Phases 0–2 complete (Kannada-first bilingual showcase, gallery, lightbox, and OCI deployment shipped — see [docs/roadmap.md](docs/roadmap.md) and [docs/features.md](docs/features.md)).

## Quick Start & Deployment

Because the app fetches `data/apps.json` via `fetch()`, serve the directory over HTTP rather than opening `index.html` via `file://`:

```bash
# Local preview
python3 -m http.server 8088
# Open http://localhost:8088

# Deploy static site -> OCI (colorcode-vm:/var/www/siritech)
./scripts/deploy_oci.sh --dry-run
./scripts/deploy_oci.sh
```

## How to Add a New App or Real Screenshots

1. Create a folder for the app's assets:
   ```bash
   mkdir -p assets/apps/<app-slug>
   ```
2. Add the app icon (`icon.svg` or `icon.png`) and one or more screenshots (`screen-1.webp`, `screen-2.png`, etc.) into `assets/apps/<app-slug>/`.
3. Add a new object to the `apps` array in [`data/apps.json`](data/apps.json) (or update an existing app's `screenshots` array).
4. Reload the page—the showcase grid, filters, stats, detail modal, and global gallery update automatically.

## Documentation

| Document | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Project-specific agent rules, conventions, and architecture boundaries |
| [docs/architecture.md](docs/architecture.md) | Living architecture blueprint: OCI edge, unified SSH tunnel, port registry & onboarding checklist |
| [docs/roadmap.md](docs/roadmap.md) | Target architecture components, numbered delivery phases, and exit checks |
| [docs/features.md](docs/features.md) | Master committed feature catalog with difficulty, priority, and status |
| [docs/ideas.md](docs/ideas.md) | Uncommitted / parking-lot ideas and future enhancement candidates |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Known issues, root causes, fixes, and prevention steps |
| [deploy/Caddyfile.example](deploy/Caddyfile.example) | Example Caddy static-hosting configuration for `siritech.cc` |
