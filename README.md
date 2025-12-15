# mgmt-automation

Demo-ready rebrand of the mgmt-automation project management platform. This codebase is distributed under AGPL-3.0 and derived from the mgmt-automation project (https://github.com/makemgmt-automation/mgmt-automation).

## What this is

- Modern project management web app for demo purposes.
- Frontend: React + React Router + Vite, TypeScript, Tailwind utilities, MobX state, workspace-scoped packages.
- Backend: Django + Django REST Framework, Channels, Celery, Postgres/Redis/Mongo clients, gunicorn/uvicorn.
- Realtime service: Node/TypeScript with Hocuspocus + Yjs over WebSockets.

## Getting started

1. Install pnpm (>=10) and Node 22+, plus Python 3.10+ for the API.
2. Install deps: pnpm install.
3. Run everything: pnpm dev (web 3000, admin 3001, live collab, API via Django).
4. See AGENTS.md for repo-wide commands.

## Branding note

- All former "mgmt-automation" branding is being reworked to "mgmt-automation" for this demo.
- AGPL-3.0 license and original notices remain; keep source available to anyone who can access a running deployment.
