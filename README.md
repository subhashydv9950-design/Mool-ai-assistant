# MOOL AI Assistant

A modular, responsive AI workspace for Web and Android, with Free and Premium tiers planned.

## Open the project

- GitHub repository: https://github.com/subhashydv9950-design/Mool-ai-assistant
- GitHub Pages: https://subhashydv9950-design.github.io/Mool-ai-assistant/

## Current verified scope

The repository currently contains a React + TypeScript + Vite frontend foundation: a responsive dark workspace dashboard, searchable tool catalogue, navigation states and a starter chat composer.

**Important:** the chat composer, attachments, web research, voice input and tool cards are currently UI placeholders. Live AI responses, accounts, database persistence, research, media generation, agents and billing are not connected yet.

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Project structure

- `src/App.tsx` — dashboard and starter interactions
- `src/styles.css` — responsive design system
- `src/main.tsx` — React entry point
- `docs/MASTER_FEATURE_CATALOGUE.md` — unified feature scope and roadmap
- `docs/IMPLEMENTATION_AND_QA_PLAN.md` — ordered build sequence, security rules and release gates
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment workflow

## Architecture direction

React + TypeScript + Vite frontend; secure backend API; provider-neutral AI gateway; managed database/auth; separately integrated research, files, image, video, voice, agents and billing services. Provider secrets must remain server-side.

## Deployment

The Vite base path is configured for the GitHub Pages repository URL. GitHub Actions builds the site and deploys the `dist` directory. In repository Settings → Pages, set the build and deployment source to **GitHub Actions** if it is not already selected.

A workflow file being present does not prove deployment succeeded. Check the Actions tab for a green run and open the published URL on mobile and desktop.

## Completion policy

A feature is complete only after implementation, tests and verification. See the master catalogue and implementation/QA plan for the full scope and release gates.
