# Ideas & Parking Lot — SiriTech (`siritech.cc`)

Uncommitted (`Not planned`) ideas for future iterations. Follow **Capture → Commit → Ship** before moving any item into [`docs/roadmap.md`](roadmap.md) and [`docs/features.md`](features.md).

## Short-Term Candidates

- **Automated Screenshot Capture Script:** A small Playwright/Chromium helper script to capture fresh desktop & mobile WebP screenshots from `taranga`, `smruthi`, `nidhi`, and `vaani` directly into `assets/apps/<id>/`.
- **Deep-Linkable App Modals (`#app=taranga`):** Sync the open app detail modal with the URL hash so specific app showcase cards can be shared directly.
- **Changelog / Release Highlights:** Optional `"updates"` array per app in `data/apps.json` to display recent milestones inside the app detail modal.

## Long-Term Candidates

- **Live Service Health Badges:** A lightweight OCI health-aggregator endpoint (or Caddy status JSON) to show real-time Online/Maintenance indicators for each `*.siritech.cc` subdomain without CORS issues.
- **Public vs. Private App Grouping:** Optional tag/filter distinguishing publicly accessible apps (e.g., Taranga) from owner-authenticated personal apps (e.g., Nidhi, Smruthi, Vaani).
- **One-Command Deploy Script (`scripts/deploy_oci.sh`):** `rsync` wrapper matching Taranga's deployment pattern to push updates to `/var/www/siritech` on the OCI VM.
