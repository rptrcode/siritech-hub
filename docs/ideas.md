# Ideas & Parking Lot — SiriTech (`siritech.cc`)

Uncommitted (`Not planned`) ideas for future iterations. Follow **Capture → Commit → Ship** before moving any item into [`docs/roadmap.md`](roadmap.md) and [`docs/features.md`](features.md).

## Short-Term Candidates

- **Automated Screenshot Capture Script:** A small Playwright/Chromium helper script to capture fresh desktop & mobile WebP screenshots from `taranga`, `smruthi`, `nidhi`, and `vaani` directly into `assets/apps/<id>/`.
- **Deep-Linkable App Modals (`#app=taranga`):** Sync the open app detail modal with the URL hash so specific app showcase cards can be shared directly.
- **Changelog / Release Highlights:** Optional `"updates"` array per app in `data/apps.json` to display recent milestones inside the app detail modal.

## Long-Term Candidates

- **Live Service Health Badges:** A lightweight OCI health-aggregator endpoint (or Caddy status JSON) to show real-time Online/Maintenance indicators for each `*.siritech.cc` subdomain without CORS issues (pairs naturally with the standardized `/api/health` contract below).
- **Public vs. Private App Grouping:** Optional tag/filter distinguishing publicly accessible apps (e.g., Taranga) from owner-authenticated personal apps (e.g., Nidhi, Smruthi, Vaani).

## Cross-Project Shared Platform Candidates

Reusable building blocks that could be shared across **Taranga**, **Smruthi**, **Nidhi**, **Vaani**, **siritech.cc**, and future SiriTech apps.

### FastAPI + SQLite Backend Foundation
- **Two-Tier Config Loader:** Shared server-side YAML config loader (`config.yaml` + `config.example.yaml` + env-var overrides) paired with a standard `app_settings` SQLite table and `/api/settings` router for UI preferences.
- **Auth, Session & Security Layer:** Shared single-user/owner auth (PIN/password/passkey/token with cookie & Bearer token support for Android clients), CORS configuration, and rate-limiting middleware.
- **Standardized API & Health Contract:** Common `/api/health` payload (app name, version, DB status, uptime), consistent error response envelope, and structured request logging.
- **Encrypted Backup & Restore Module:** Shared `age`-encrypted `rclone` Google Drive backup/verify/restore script + FastAPI trigger/status endpoint for all SQLite-backed apps (e.g., Smruthi, Nidhi, future apps).
- **SQLite Pragmas & Maintenance Helper:** Shared connection helper configuring `WAL` mode, `foreign_keys = ON`, `busy_timeout`, and periodic `VACUUM` / integrity checks.

### Zero-Build Web Frontend Primitives
- **Bilingual i18n Engine (`kn` / `en`):** Shared lightweight `i18n.js` helper with Kannada-first fallback, `localStorage` persistence, and `data-i18n` DOM binding.
- **API Client & Offline/Error Handling:** Small shared `api.js` wrapper for `fetch()` with auth headers, JSON error parsing, toast notifications, and offline/reconnecting banners.
- **Reusable UI Shell & Components:** Shared top navbar (brand mark, `ಕನ್ನಡ / EN` toggle, `System/Light/Dark` toggle, and optional cross-app SiriTech app-switcher menu), plus common modal/dialog, toast, empty-state, and loading skeleton patterns.
- **PWA Boilerplate:** Shared web app manifest template, service worker caching strategy, and icon generation conventions.

### Android (Kotlin + Jetpack Compose) Foundation
- **Networking & Auth Client:** Shared Ktor/Retrofit + OkHttp client configured for `*.siritech.cc` endpoints, encrypted token storage (`EncryptedSharedPreferences`/DataStore), configurable server URL, and offline retry handling.
- **Biometric / App Lock Gate:** Reusable `BiometricPrompt` + lock-on-background wrapper for private apps (Nidhi, Smruthi, future apps).
- **Common Compose UI Kit:** Shared top app bar, bottom navigation/sheet patterns, IST-aware date/time pickers, INR (`₹`) & Kannada formatting helpers, empty/error states, and a standard Settings screen scaffold (Theme, Language, Server URL, Backup status).
- **Background Sync & Notification Channels:** Shared `WorkManager` retry/sync wrapper and standardized Android notification channel helpers for reminders (bills/renewals, habits/tasks, radio schedules).

### DevOps, Deployment & Quality
- **OCI Caddy & Systemd Templates:** Parameterized Caddyfile snippets (security headers, gzip/zstd, reverse proxy, TLS) and hardened `systemd` service & backup timer templates.
- **Unified Deploy & Smoke-Test Script Pattern:** Standardized `deploy_oci.sh` template (`rsync`, `--dry-run`, service restart, and post-deploy `/api/health` verification) across all SiriTech repos.
- **Shared Playwright Smoke-Test & Screenshot Pipeline:** Extend the automated screenshot capture idea into a shared Playwright verification + WebP screenshot capture flow feeding directly into `siritech/assets/apps/<id>/`.
- **Unified Project Scaffold & Docs Template:** Shared repo starter (`README.md`, `AGENTS.md`, `docs/roadmap.md`, `docs/features.md`, `docs/ideas.md`, `TROUBLESHOOTING.md`, `.gitignore`, and lint/test scripts) for new SiriTech projects.
- **Private Ops & Backup Freshness Digest:** Owner-only summary (web view or daily push/ntfy alert) checking backup age, disk usage, failed `systemd` timers, and service health across all `*.siritech.cc` apps.
- **Shared `pytest` & API Contract Test Kit:** Common fixtures for disposable SQLite DBs, FastAPI `TestClient`, auth headers, and `/api/health` + `/api/settings` contract assertions.

### AI, Voice & Media Utilities
- **Shared Local Transcription Worker/Service:** Shared Whisper/transcription worker or internal service for **Taranga** (radio schedules) and **Smruthi** (voice notes) to avoid duplicating model weights, job queues, and Kannada/English post-processing.
- **Shared Media & Asset Optimizer:** Common helpers for WebP image compression/thumbnailing (Smruthi photo memories, `siritech.cc` screenshots) and `ffmpeg`/audio cache pruning (Taranga, Vaani).

### Calendar, Reminders & Notifications
- **Unified Notification & Alert Router:** Single notification abstraction supporting Android local notifications, Web Push/PWA alerts, and optional **Vaani** Alexa TTS / IST chime announcements (e.g., Nidhi bill/PUC reminders, Smruthi habit nudges, Taranga show alerts).
- **Shared RFC 5545 `.ics` / `webcal://` Feed Generator:** Reuse Taranga's calendar feed generator so **Nidhi** (credit card due dates, insurance/PUC renewals) and **Smruthi** (task deadlines) can expose subscribable private calendar feeds.

### Data, Sync & Search
- **Offline-First Sync Convention (Android ↔ FastAPI):** Standard `id` (UUID), `updated_at`, soft-delete (`deleted_at`), and outbox/delta-sync endpoints so **Smruthi** and **Nidhi** Android apps handle offline edits and reconnection uniformly.
- **SQLite FTS5 Bilingual Search Helper:** Reusable full-text search indexing and query helper tuned for mixed English + Kannada text (Taranga program archive, Smruthi journal/tasks, Nidhi transactions).
- **Standard Data Export / Portability Helper:** One-click JSON/CSV/ZIP export convention across all personal apps so user data is always portable outside SQLite.

### Cross-App UX & Self-Hosted Distribution
- **Self-Hosted Android APK Release & Update Checker:** Lightweight version/APK endpoint on OCI plus a shared Compose "Update Available" checker to distribute **Smruthi**, **Nidhi**, and future Android APK updates directly to personal devices without Play Store.
- **Unified Icon & Brand Asset Pipeline:** One source SVG per app generating Android adaptive icons, Web favicons, PWA `maskable` icons, and `siritech.cc` showcase icons consistently.
- **Cross-App Deep Linking (Android App Links + Web Routes):** Standard `https://<app>.siritech.cc/...` link conventions so notifications, `.ics` calendar entries, and `siritech.cc` open directly into the right Android screen or web view.
- **Shared "About & Diagnostics" Screen:** Common modal/screen in Web & Android showing app version/commit, backend `/api/health`, last encrypted backup timestamp, and storage stats.
