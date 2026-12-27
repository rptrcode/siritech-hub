# SiriTech (`siritech.cc`) — System & Tunnel Architecture

Living architecture blueprint for the **`siritech.cc`** portal and the unified OCI edge + home-server reverse tunnel topology powering all self-hosted SiriTech applications.

---

## 1. System & Deployment Topology

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'background': '#ffffff', 'lineColor': '#334155'}, 'flowchart': {'curve': 'stepAfter'}}}%%
flowchart LR
  subgraph EDGE["Public Clients & DNS (*.siritech.cc)"]
    CLIENTS["Web Browsers / PWA /\nAndroid Clients"]
  end

  subgraph OCI["OCI Edge VM (colorcode-vm · 129.225.100.249)"]
    CADDY["Caddy HTTPS Proxy\n(:80 / :443 Auto TLS)"]
    STATIC[("/var/www/siritech\nsiritech.cc Static Portal")]
    SSHD["Hardened OpenSSH\napps-tunnel (/sbin/nologin)\nPermitListen 6 loopback ports"]
  end

  subgraph HOME["Home Linux Host (Ubuntu · systemd --user)"]
    TUNNEL["multiapps-oci-tunnel.service\n~/.config/siritech/ssh_config\n1 multiplexed SSH -NT session"]

    subgraph APPS["Loopback / Local FastAPI Services"]
      TARANGA["taranga.service\n:8069"]
      INCHARA["inchara-api.service\n127.0.0.1:8070"]
      VAANI["vaani.service\n:8169"]
      PUSTAKA["pustaka-api.service\n127.0.0.1:8765"]
      NIDHI["nidhi-api.service\n127.0.0.1:9169"]
      SMRUTHI["smruthi-api.service\n127.0.0.1:9170"]
    end

    DB[("Per-App SQLite DBs +\nSibling .auth.db Stores")]
  end

  CLIENTS -->|"HTTPS (TLS 1.3)"| CADDY
  CADDY -->|"siritech.cc"| STATIC
  CADDY -->|"127.0.0.1:18069..19170"| SSHD
  TUNNEL -.->|"Outbound SSH (-R)\n6 RemoteForwards"| SSHD
  TUNNEL --> TARANGA
  TUNNEL --> INCHARA
  TUNNEL --> VAANI
  TUNNEL --> PUSTAKA
  TUNNEL --> NIDHI
  TUNNEL --> SMRUTHI
  TARANGA --> DB
  INCHARA --> DB
  VAANI --> DB
  PUSTAKA --> DB
  NIDHI --> DB
  SMRUTHI --> DB

  classDef client fill:#c9971a,stroke:#9a7212,color:#ffffff;
  classDef gateway fill:#2563eb,stroke:#1d4ed8,color:#ffffff;
  classDef service fill:#f4d03f,stroke:#c9a215,color:#1f2937;
  classDef auth fill:#dc2626,stroke:#b91c1c,color:#ffffff;
  classDef db fill:#2c5282,stroke:#1a365d,color:#ffffff;

  class CLIENTS client;
  class CADDY,TUNNEL gateway;
  class TARANGA,INCHARA,VAANI,PUSTAKA,NIDHI,SMRUTHI service;
  class SSHD auth;
  class STATIC,DB db;

  style EDGE fill:#ffffff,stroke:#1d5fa7,stroke-width:2px,color:#0f4c81
  style OCI fill:#ffffff,stroke:#1d5fa7,stroke-width:2px,color:#0f4c81
  style HOME fill:#ffffff,stroke:#1d5fa7,stroke-width:2px,color:#0f4c81
  style APPS fill:#ffffff,stroke:#2b6cb0,stroke-width:1.5px,stroke-dasharray:5 4,color:#0f4c81
```

---

## 2. Port & Service Registry

All tunneled apps share **one** outbound reverse SSH tunnel (`multiapps-oci-tunnel.service` using `~/.config/siritech/ssh_config` and OCI user `apps-tunnel`). Each app runs as an independent `systemd --user` service and can be restarted without affecting the tunnel or any other app.

| App | Subdomain | OCI Loopback Port | Home Port & Bind | Home `systemd --user` Unit | OCI Caddyfile | Auth Model |
| --- | --- | --- | --- | --- | --- | --- |
| **SiriTech Portal** | `siritech.cc` | *(static)* | *(served on OCI)* | — | `/etc/caddy/siritech/Siritech.Caddyfile` | Public static site |
| **Taranga** | `taranga.siritech.cc` | `127.0.0.1:18069` | `0.0.0.0:8069` | `taranga.service` | `/etc/caddy/Caddyfile` | Public radio + admin token |
| **Inchara Tunes** | `inchara.siritech.cc` | `127.0.0.1:18070` | `127.0.0.1:8070` | `inchara-api.service` | `/etc/caddy/inchara/Inchara.Caddyfile` | Single-owner `.auth.db` (Bearer + `HttpOnly` cookie) |
| **Vaani** | `vaani.siritech.cc` | `127.0.0.1:18169` | `0.0.0.0:8169` | `vaani.service` | `/etc/caddy/Caddyfile` | Home audio WebUI |
| **Pustaka Mane** | `pustaka.siritech.cc` | `127.0.0.1:18765` | `127.0.0.1:8765` | `pustaka-api.service` | `/etc/caddy/pustaka/Pustaka.Caddyfile` | Single-owner auth (`PUSTAKA_AUTH_ENABLED=true`) |
| **Nidhi** | `nidhi.siritech.cc` | `127.0.0.1:19169` | `127.0.0.1:9169` | `nidhi-api.service` | `/etc/caddy/nidhi/Nidhi.Caddyfile` | Single-owner `.auth.db` (Bearer) |
| **Smruthi** | `smruthi.siritech.cc` | `127.0.0.1:19170` | `127.0.0.1:9170` | `smruthi-api.service` | `/etc/caddy/smruthi/Smruthi.Caddyfile` | Single-owner `.auth.db` (Bearer) |

---

## 3. Tunnel Security Hardening

- **Single locked-down OCI user (`apps-tunnel`):**
  - Shell set to `/sbin/nologin` (no interactive shell).
  - `/etc/ssh/sshd_config.d/90-multiapps-tunnel.conf` enforces `AuthenticationMethods publickey`, `AllowTcpForwarding remote`, `AllowStreamLocalForwarding no`, `GatewayPorts no`, `PermitTunnel no`, `PermitTTY no`, `MaxSessions 0`, `ClientAliveInterval 15`, `ClientAliveCountMax 2`, and an explicit `PermitListen` allowlist of only the 6 loopback ports.
  - `/home/apps-tunnel/.ssh/authorized_keys` mirrors the same `restrict,port-forwarding,permitlisten="..."` constraint at the key level (defense in depth).
- **Home client (`multiapps-oci-tunnel.service`):**
  - Runs with `NoNewPrivileges=true`, `ExitOnForwardFailure yes`, `ServerAliveInterval 15`, `ServerAliveCountMax 2`, `Restart=always`, `RestartSec=3`, and `StartLimitIntervalSec=0`.
- **Loopback isolation:** Private apps (`nidhi`, `smruthi`, `pustaka`, `inchara`) bind strictly to `127.0.0.1` on the home machine so they are unreachable from the local LAN.

---

## 4. 3-Step Checklist for Onboarding a Future App

1. **Pick a free port pair** (e.g., home `127.0.0.1:<PORT>` ↔ OCI `127.0.0.1:1<PORT>`) and create its `systemd --user` service.
2. **Allow the port on OCI & add the `RemoteForward`:**
   - Add `127.0.0.1:1<PORT>` to `PermitListen` in OCI `/etc/ssh/sshd_config.d/90-multiapps-tunnel.conf` **and** `/home/apps-tunnel/.ssh/authorized_keys`, then `sudo sshd -t && sudo systemctl reload sshd`.
   - Add `RemoteForward 127.0.0.1:1<PORT> 127.0.0.1:<PORT>` to `~/.config/siritech/ssh_config` and run `systemctl --user restart multiapps-oci-tunnel.service`.
3. **Add Caddy route & portal entry:**
   - Add `/etc/caddy/<app>/<App>.Caddyfile`, import it in `/etc/caddy/Caddyfile`, validate (`sudo caddy validate --config /etc/caddy/Caddyfile`), and reload Caddy (`*.siritech.cc` wildcard DNS already points to `129.225.100.249`).
   - Add the app's bilingual entry + icons/screenshots to `data/apps.json` and run `./scripts/deploy_oci.sh`.
