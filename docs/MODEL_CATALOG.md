# MOOL AI model catalogue

## Product modes

MOOL modes are stable product-level routing choices. The browser sends a MOOL mode key only; the server resolves it to a provider endpoint, credential and model ID. Provider model IDs and credentials must never be supplied by the browser.

| Mode | Intended workload | Model environment key | Optional provider override |
|---|---|---|---|
| MOOL Auto | General default | `AI_PROVIDER_MODEL` | `AI_PROVIDER_BASE_URL`, `AI_PROVIDER_API_KEY` |
| MOOL Quick | Short everyday requests | `MOOL_MODEL_QUICK` | `MOOL_QUICK_PROVIDER_BASE_URL`, `MOOL_QUICK_PROVIDER_API_KEY` |
| MOOL Balanced | Writing, learning and analysis | `MOOL_MODEL_BALANCED` | `MOOL_BALANCED_PROVIDER_BASE_URL`, `MOOL_BALANCED_PROVIDER_API_KEY` |
| MOOL Deep Reasoning | Multi-step reasoning | `MOOL_MODEL_DEEP` | `MOOL_DEEP_PROVIDER_BASE_URL`, `MOOL_DEEP_PROVIDER_API_KEY` |
| MOOL Code | Programming and code review | `MOOL_MODEL_CODE` | `MOOL_CODE_PROVIDER_BASE_URL`, `MOOL_CODE_PROVIDER_API_KEY` |
| MOOL Vision | Image and visual understanding | Reserved | Not implemented |

Each non-Auto mode can use its own compatible provider URL and API key. If those two optional values are omitted, it uses the shared `AI_PROVIDER_BASE_URL` and `AI_PROVIDER_API_KEY`. Each mode still requires its own model ID. There is no implicit fallback to Auto.

## Provider contract

The first adapter contract uses an OpenAI-compatible `/chat/completions` endpoint. This enables compatible providers to be configured independently per MOOL mode. It does not imply that every provider is compatible without provider-specific adapter work. Remote provider URLs must use HTTPS; credentials, query parameters and fragments are rejected in provider base URLs. Provider HTTP redirects are not followed, provider responses must be JSON, and response bodies are capped at 1 MiB.

## Routing and safety rules

1. The client may request only a known MOOL mode; it cannot select a raw provider model ID or URL.
2. The server exposes only modes with a configured model, provider URL and API key.
3. Mode-specific credentials are preferred; shared server-side provider credentials are the fallback configuration only.
4. Unconfigured modes return an explicit error and never silently switch to Auto or another model.
5. The upstream model ID and provider endpoint are selected exclusively from server environment configuration.
6. Vision mode is rejected until validated image payloads, size limits, MIME/signature checks, and a vision-capable provider adapter are implemented.
7. Exact provider model IDs, current availability, modality support, pricing, context limits, region and provider terms must be verified before production enablement.
8. Authentication, plan entitlements, durable quotas, credit accounting, streaming, retries and intelligent fallback routing are not yet implemented.

## Current status

- [x] Stable MOOL mode names and server-side mode registry.
- [x] Configured-mode discovery endpoint.
- [x] Server-side routing for Auto, Quick, Balanced, Deep and Code.
- [x] Independent provider URL/API key overrides for each text mode.
- [x] Provider URL validation and explicit errors for unavailable modes.
- [ ] Provider credentials and deployment configured.
- [ ] Exact production model IDs verified against official provider documentation.
- [ ] Vision input adapter, auth, metering, fallback and streaming.
