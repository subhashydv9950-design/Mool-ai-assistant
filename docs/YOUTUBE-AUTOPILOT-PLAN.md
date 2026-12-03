# MOOL AI — YouTube Autopilot

Status: Phase YT-01 foundation specification; implementation is incremental.
Owner profile: autonomous faceless AI video channel, AI-selected topics, Hinglish output.

## Approved operating profile

- Content discovery: choose topics using current research, audience fit, originality, and channel analytics; do not assume one fixed niche.
- Language: natural Hinglish.
- Format: faceless AI videos.
- Shorts target: 3 per day.
- Long-form target: 1 every 3 days.
- Time zone: Asia/Kolkata.
- Run mode: continuous until the owner issues STOP.
- STOP must pause future jobs and prevent new uploads; it must not delete published videos or existing drafts.
- RESUME continues from the durable schedule without duplicating completed uploads.

## Agent topology

1. Orchestrator — owns the workflow state, schedule, retries, budgets, and stop/resume commands.
2. Trend Research — gathers current sources and candidate topics.
3. Audience/Channel Analyst — scores topic fit using authorized YouTube Analytics data.
4. Fact Checker — verifies claims against primary/reputable sources and records citations.
5. Script Writer — creates original Hinglish scripts, hooks, narration, and scene plans.
6. Storyboard/Visual Planner — creates shot-by-shot faceless visual directions.
7. Voice — generates narration through a configured TTS provider.
8. Video Renderer — assembles licensed/generated visuals, narration, captions, and music with rights checks.
9. Thumbnail/Metadata — creates thumbnail concepts, title, description, chapters, and relevant hashtags.
10. Quality & Policy Reviewer — checks factual accuracy, originality, accessibility, synthetic-media disclosure needs, music/visual rights, and YouTube policy risks.
11. Publisher — uploads through YouTube Data API using owner-authorized OAuth; schedules only within quota and configured windows.
12. Analytics & Learning — reads authorized analytics and adjusts future topic/packaging decisions.

Agents exchange versioned JSON artifacts through a durable workflow store. Agents do not share secrets or directly call each other's private credentials.

## Daily production policy

- Target exactly 3 Shorts per calendar day and one long-form video every 3 days, subject to successful generation, review, API quota, and channel eligibility.
- Use Asia/Kolkata for day boundaries and scheduling.
- Build a rolling content queue so a temporary provider failure does not silently change the cadence.
- A job has an idempotency key based on channel, format, planned publication date, and slot. Retries must not create duplicate uploads.
- Failed jobs enter retry/backoff and then a visible blocked state; never mark them published without YouTube confirmation.
- Do not publish low-quality, unsupported, duplicate, misleading, or rights-unclear content merely to satisfy the target count.
- Keep an auditable record of sources, script versions, asset provenance, reviewer results, upload IDs, and publication status.

## Control commands

- START YOUTUBE AUTOPILOT — validate configuration, then activate the continuous scheduler.
- PAUSE YOUTUBE AUTOPILOT — stop starting new production jobs; preserve queue.
- RESUME YOUTUBE AUTOPILOT — continue eligible queued work.
- STOP YOUTUBE AUTOPILOT — cancel future schedules and prevent new uploads; retain history and already-published videos.
- STATUS YOUTUBE AUTOPILOT — report scheduler state, next slots, queue, failures, and last confirmed upload.

Commands must be authenticated and authorized for the channel owner. A chat message alone must not be treated as authorization to connect a channel or grant OAuth scopes.

## Required integrations before live operation

- Durable database for channel configuration, workflow state, schedules, artifacts, and audit events.
- Durable job queue/worker and always-on scheduler; browser timers and GitHub Pages are not suitable.
- Authenticated backend and secret manager.
- YouTube OAuth 2.0 consent and least-privilege scopes for upload and analytics. Tokens stay server-side, encrypted at rest, revocable, and never placed in browser code or Git.
- Research/search provider, LLM provider, TTS provider, video generation/rendering provider, and image/thumbnail provider.
- Storage for generated media with retention and deletion controls.
- Quota tracking, provider spend caps, rate limits, retries, monitoring, and alerting.

## Publishing and safety gates

- Initial rollout uses review-before-publish. After a successful test period, the owner may explicitly enable automatic publishing.
- The quality gate blocks uploads with unverified factual claims, reused/near-duplicate scripts, unlicensed assets, unauthorized music, misleading metadata, or missing required synthetic/altered-content disclosure.
- Do not fabricate endorsements, testimonials, events, news, or real-person footage.
- Use original scripts and properly licensed or generated assets; maintain provenance records.
- Respect YouTube API quota, community guidelines, spam/deceptive-practices rules, and monetization/reused-content requirements.
- The system optimizes for audience value and sustainable channel health, not guaranteed virality or artificial engagement.

## Implementation sequence

- YT-01: define channel operating profile, agent contracts, durable state model, commands, schedule rules, and safety gates. (This document.)
- YT-02: backend data model, authenticated channel workspace, encrypted OAuth connection flow, and channel settings.
- YT-03: durable scheduler, queue, idempotency, retries, pause/resume/stop/status controls.
- YT-04: research, fact-check, script, storyboard, and metadata agent pipeline.
- YT-05: TTS, visual generation, rendering, captions, thumbnail, and media storage.
- YT-06: quality/policy gates and review dashboard.
- YT-07: YouTube upload/scheduling integration and quota-aware publisher.
- YT-08: analytics feedback loop, monitoring, cost controls, and operational tests.
- YT-09: staged launch, end-to-end verification, and opt-in automatic publishing.

No phase is complete merely because its design is written. Each phase requires code, tests, and documented verification.
