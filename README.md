# BÄKO Hackathon

Gruppe: CoCo | 20. März 2026 - 22. März 2026

Almouthana | [Github](https://github.com/)

Clinton | [Github](https://github.com/anonymouslearner-en)

Mano | [Github](https://github.com/)

Lorenz | [Github](https://github.com/)

---

## Tech Stack

| Layer    | Tech                                            |
| -------- | ----------------------------------------------- |
| Frontend | React 19, TypeScript, Vite, Tailwind, Shadcn/ui, React Router |
| Backend  | Kotlin, Spring Boot 3.4, Gradle                 |
| Database | PostgreSQL 17                                    |
| Infra    | Docker Compose (macOS / Linux ARM+x86 / Windows) |

## Voraussetzungen

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (macOS / Windows) oder Docker Engine + Compose (Linux)

Das ist alles. Kein Java, kein Node, kein Gradle lokal nötig.

## Quickstart

```bash
# Alles starten (Production-Build)
docker compose up --build

# Frontend: http://localhost:3000
# Backend:  http://localhost:8080/api/health
# Postgres: localhost:5432
```

## Entwicklung (mit Hot Reload)

```bash
# Backend + DB + Frontend mit Hot Reload
docker compose --profile dev up --build

# Frontend-Dev: http://localhost:5173  (Vite mit HMR)
# Backend:      http://localhost:8080/api/health
```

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
# Logs anschauen
docker compose logs -f backend

# Nur DB + Backend starten
docker compose up db backend

# Alles stoppen und Volumes löschen (DB-Reset)
docker compose down -v

# In den Backend-Container springen
docker compose exec backend sh

# Direkt auf die DB zugreifen
docker compose exec db psql -U baeko
```
