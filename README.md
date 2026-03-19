# BÄKO Hackathon

Gruppe: CoCo | 20. März 2026 - 22. März 2026

Almouthana | [Github](https://github.com/)

Clinton | [Github](https://github.com/anonymouslearner-en)

Mano | [Github](https://github.com/)

Lorenz | [Github](https://github.com/)

---

## Tech Stack

| Layer    | Tech                                                          |
| -------- | ------------------------------------------------------------- |
| Frontend | React 19, TypeScript, Vite, Tailwind, Shadcn/ui, React Router |
| Backend  | Kotlin, Spring Boot 3.4, Gradle                               |
| Database | PostgreSQL 17                                                 |
| Infra    | Docker Compose (macOS / Linux ARM+x86 / Windows)              |

## Voraussetzungen

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (macOS / Windows) oder Docker Engine + Compose (Linux)
- `make` (siehe [Make installieren](#make-installieren))

Das ist alles. Kein Java, kein Node, kein Gradle lokal nötig.

## Make installieren

<details>
<summary><strong>macOS</strong></summary>

`make` ist in den Xcode Command Line Tools enthalten:

```bash
xcode-select --install
```

Alternativ via Homebrew:

```bash
brew install make
```

</details>

<details>
<summary><strong>Windows</strong></summary>

Option 1 — via [Chocolatey](https://chocolatey.org/):

```powershell
choco install make
```

Option 2 — via [winget](https://learn.microsoft.com/en-us/windows/package-manager/winget/):

```powershell
winget install GnuWin32.Make
```

Danach sicherstellen, dass `make` im PATH liegt (Terminal neu starten).

</details>

<details>
<summary><strong>Linux (Debian / Ubuntu)</strong></summary>

```bash
sudo apt update && sudo apt install make
```

</details>

Überprüfen:

```bash
make --version
```

## Quickstart

```bash
# Alle verfügbaren Befehle anzeigen
make help

# Alles starten (Production-Build)
make up

# Frontend: http://localhost:3000
# Backend:  http://localhost:8080/api/health
# Postgres: localhost:5432
```

## Entwicklung (mit Hot Reload)

```bash
# Backend + DB + Frontend mit Hot Reload
make dev

# Frontend-Dev: http://localhost:5173  (Vite mit HMR)
# Backend:      http://localhost:8080/api/health
```

## IntelliJ IDEA Setup (Docker-basiert)

> IntelliJ IDEA Ultimate wird benötigt (Docker-Integration ist nicht in der Community Edition enthalten).

1. **Projekt öffnen** — `File → Open` → Projektverzeichnis auswählen.
2. **Docker-Plugin aktivieren** — `Settings → Plugins → Docker` muss installiert und aktiviert sein.
3. **Docker-Verbindung konfigurieren** — `Settings → Build, Execution, Deployment → Docker` → `+` klicken → `Docker for macOS` / `Docker for Windows` auswählen → `Apply`.
4. **Services-Tab öffnen** — `View → Tool Windows → Services` (oder <kbd>⌘ 8</kbd> / <kbd>Alt+8</kbd>).
5. **Docker Compose starten** — Im Services-Tab Rechtsklick auf `docker-compose.yml` → `Run` (oder mit Profil: Rechtsklick → `Modify Run Configuration` → unter _Command_ `--profile dev` ergänzen).
6. **Logs & Container** — Im Services-Tab können Logs, Ports und Shell für jeden Container direkt eingesehen werden.

## Shadcn/ui Komponenten hinzufügen

```bash
# Im frontend-dev Container oder lokal mit Node:
cd frontend
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
# etc.
```

## Projektstruktur

```
├── docker-compose.yml
├── .env                        # DB-Konfiguration
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf              # Prod: SPA routing + API proxy
│   ├── src/
│   │   ├── components/ui/      # Shadcn/ui Komponenten
│   │   ├── pages/              # Seiten (React Router)
│   │   ├── lib/                # Utilities
│   │   └── App.tsx             # Router Setup
│   └── ...
├── backend/
│   ├── Dockerfile
│   ├── build.gradle.kts
│   └── src/main/kotlin/com/coco/baeko/
│       ├── BaekoApplication.kt
│       ├── controller/
│       ├── model/
│       ├── repository/
│       └── service/
└── db/
    └── init.sql                # Initiales DB-Schema
```

## Nützliche Befehle

```bash
make help              # Alle Befehle anzeigen
make up                # Production-Build starten
make dev               # Dev-Modus mit Hot Reload
make down              # Alles stoppen
make restart           # Neu starten
make logs              # Alle Logs folgen
make logs-be           # Nur Backend-Logs
make logs-fe           # Nur Frontend-Logs
make build             # Images neu bauen (ohne Cache)
make clean             # Stoppen + Volumes löschen (DB-Reset!)
make db-shell          # psql Shell öffnen
make db-reset          # Datenbank zurücksetzen
make backend-shell     # Shell im Backend-Container
make frontend-shell    # Shell im Frontend-Container
```
