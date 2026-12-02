# MOOL AI Assistant

A modular, responsive AI workspace for Web and Android, with Free and Premium tiers planned.

## Current state
The repository contains the Phase 01 frontend foundation: a responsive dark workspace dashboard, searchable tool catalogue, navigation states, and a starter chat composer. The composer is a UI placeholder; live AI responses, accounts, persistence, research, and media generation are **not yet connected**.

## Run locally
```bash
npm install
npm run dev
npm run build
```

## Structure
- `src/App.tsx` — dashboard and starter interactions
- `src/styles.css` — responsive design system
- `src/main.tsx` — React entry point
- `docs/MASTER_FEATURE_CATALOGUE.md` — unified feature scope and phased roadmap

## Architecture direction
React + TypeScript + Vite frontend; secure backend API; provider-neutral AI gateway; managed database/auth; separately integrated research, files, image, video, voice, agents and billing services. Provider secrets must remain server-side.

## Status
Phase 01 source has been committed. Dependency installation, production build, browser/device testing and deployment still need verification. See the master catalogue for phase status.
