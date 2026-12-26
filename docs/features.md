# Master Committed Feature Catalog — SiriTech (`siritech.cc`)

## Status Definitions

- **Done:** Implemented, verified, and ready for use.
- **In progress:** Currently under active development.
- **Planned:** Committed to the roadmap for an upcoming phase.
- **Deferred:** Explicitly postponed for later consideration.

## Feature Backlog

| Feature area | Difficulty | Priority | Status | Feature slice | Current scope, status notes, or dependency |
| --- | --- | --- | --- | --- | --- |
| Catalog & Extensibility | Low | High | Done | Declarative `data/apps.json` app catalog | Single source of truth for Taranga, Smruthi, Nidhi, Vaani, and any future `*.siritech.cc` apps |
| Showcase UI | Medium | High | Done | Responsive app showcase grid with search & category filters | Supports English & Kannada search, category filter pills, per-app accent colors, and direct subdomain launch links |
| Gallery & Media | Medium | High | Done | App detail modal, screenshot gallery & fullscreen lightbox | Per-app detail modal with thumbnail switcher, global app-filterable gallery section, and `←`/`→`/`Esc` lightbox navigation |
| Branding & UX | Low | Medium | Done | Kannada-first bilingual UI (`ಕನ್ನಡ / EN`) & Dark/Light theme | Defaults to Kannada (`kn`) with a top-bar `ಕನ್ನಡ / EN` toggle (`localStorage`), bilingual `data/apps.json` + `js/i18n.js`, and persistent Dark/Light theme |
| Deployment | Low | Medium | Done | Static OCI Caddy config & deploy script | `deploy/oci/Siritech.Caddyfile` + `scripts/deploy_oci.sh` syncing to `colorcode-vm:/var/www/siritech` |
| Gallery & Media | Low | Medium | Planned | Live-captured WebP/PNG screenshots for all apps | Swap initial SVG UI mockups with live screenshots from each running app |
| Deployment | Low | High | Done | Live OCI Caddy exposure for `siritech.cc` | Deployed to `colorcode-vm` under `/etc/caddy/siritech/Siritech.Caddyfile` (`siritech.cc` + `www` redirect) |
