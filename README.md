# MOOL AI Assistant

A planned all-in-one AI workspace for Web and Android: assistant, research, creation, learning, business, social media, data intelligence, developer tools, agents and automation.

## Approved product scope

The complete approved scope is documented in:
- docs/MASTER_FEATURE_CATALOGUE.md — all approved product features and delivery phases.
- docs/TECHNICAL_ARCHITECTURE.md — proposed architecture, security boundaries and infrastructure.
- docs/FILE_BY_FILE_BUILD_PLAN.md — ordered file structure, migration and implementation sequence.
- docs/TESTING_AND_RELEASE.md — verification and release gates.
- docs/SECURITY_AND_PRIVACY.md — security and privacy baseline.

## Current repository status

This repository is still an early React + TypeScript + Vite frontend foundation. The current dashboard includes UI placeholders. Live AI chat, authentication, database persistence, research, generation, agents, billing and Android packaging are not yet verified as implemented. The approved catalogue is the product target, not a completion claim.

## Current local commands

    npm install
    npm run dev
    npm run build

## Architecture direction

Retain React + TypeScript + Vite for the web foundation. Move toward a workspace monorepo with a Fastify/TypeScript API, managed PostgreSQL, private object storage, durable job queue, provider-neutral AI gateway and Capacitor Android app. Confirm hosting, vendors, pricing, data residency and provider terms before adding credentials or paid services.

## Engineering rules
- No provider or payment secrets in frontend code or Git history.
- No fake AI responses or UI-only features labelled as live.
- Every module requires typed contracts, authorization, error states and tests.
- Long-running tasks need persisted state, limits, retry and audit.
- Destructive, paid or external write actions require explicit approval.
- A green CI build is not a substitute for browser/device verification.

See the docs above before starting implementation.
