# MOOL AI model catalogue

## Product decision

MOOL AI exposes stable task-oriented modes in the interface. These are product modes, not claims that a particular third-party model is already connected.

| UI mode | Intended workload | Routing policy |
|---|---|---|
| MOOL Auto | General default | Select an available model using task type, user plan, latency, cost and capability |
| MOOL Quick | Short everyday requests | Lowest-latency eligible model that meets quality requirements |
| MOOL Balanced | General writing, learning and analysis | Balanced capability, latency and cost |
| MOOL Deep Reasoning | Multi-step analysis and complex planning | Strongest reasoning-capable model enabled for the account |
| MOOL Code | Programming, debugging and code review | Code-capable model with adequate context window |
| MOOL Vision | Image and visual understanding | Vision-capable model; reject unsupported file types safely |

## Provider families to support

The initial provider adapters should be provider-neutral and may support:

- OpenAI GPT family
- Anthropic Claude family
- Google Gemini family

Additional providers can be added behind the same adapter contract after security, terms, reliability and quality review.

## Version and availability policy

1. The browser displays MOOL modes; it never contains provider API keys or private provider model IDs.
2. Exact provider model IDs are configured on the server, not hard-coded in HTML or browser JavaScript.
3. Before enabling a model, verify its exact API identifier, current availability, supported input/output modalities, context limits, pricing, regional availability and provider terms against that provider's official API documentation.
4. Do not advertise an unverified or app-only model name as an available API model.
5. Store provider model IDs and routing weights in server-side configuration so models can be upgraded without redesigning the UI.
6. Keep a tested fallback for transient provider errors. Do not silently claim a requested model ran if fallback routing was used; disclose the actual route where appropriate.
7. User-selected modes must respect plan entitlements, rate limits and available credits. Failed generations must not consume credits.

## Current implementation status

- [x] Stable MOOL mode names and user-facing descriptions defined.
- [x] Mode selector added to the chat composer.
- [ ] Provider credentials and server-side adapters connected.
- [ ] Exact provider API model IDs verified and configured.
- [ ] Routing, fallback, usage metering and model-level tests implemented.

The interface currently selects a MOOL mode only. It does not yet call a model or generate AI responses.
