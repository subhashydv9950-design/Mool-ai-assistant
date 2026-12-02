# MOOL AI model catalogue

## Product modes

MOOL modes are stable product-level routing choices. The browser sends a mode key only; the server maps it to a provider model ID. Provider model IDs and credentials must never be supplied by the browser.

| Mode | Intended workload | Server setting | Current API support |
|---|---|---|---|
| MOOL Auto | General default | `AI_PROVIDER_MODEL` | Text |
| MOOL Quick | Short everyday requests | `MOOL_MODEL_QUICK` | Text |
| MOOL Balanced | Writing, learning and analysis | `MOOL_MODEL_BALANCED` | Text |
| MOOL Deep Reasoning | Multi-step analysis | `MOOL_MODEL_DEEP` | Text |
| MOOL Code | Programming and code review | `MOOL_MODEL_CODE` | Text |
| MOOL Vision | Image and visual understanding | Reserved | Not implemented |

## Provider contract

The first gateway slice uses an OpenAI-compatible `/chat/completions` endpoint. It can be configured with a compatible provider base URL, a server-only API key, and a model ID per enabled mode. This is an adapter contract, not proof that every provider's API is compatible without additional adapter work.

## Routing and safety rules

1. The client may request only a known MOOL mode; it cannot select a raw provider model ID.
2. The server exposes only modes whose required provider settings are configured.
3. Non-Auto modes do not silently fall back to Auto or another model. An unconfigured mode returns an explicit error.
4. The upstream model ID is selected exclusively from server environment configuration.
5. Vision mode is rejected until validated image payloads, size limits, MIME/signature checks, and a vision-capable provider adapter are implemented.
6. Exact provider model IDs, current availability, modality support, pricing, context limits, region and provider terms must be verified before production enablement.
7. Authentication, plan entitlements, durable quotas, credit accounting, streaming, retries and fallback routing are not yet implemented.

## Current status

- [x] Stable MOOL mode names and server-side mode registry.
- [x] Configured-mode discovery endpoint.
- [x] Server-side model selection for Auto, Quick, Balanced, Deep and Code.
- [x] Explicit errors for unavailable modes; no silent model substitution.
- [ ] Provider credentials and deployment configured.
- [ ] Exact production model IDs verified against official provider documentation.
- [ ] Vision input adapter, auth, metering, fallback and streaming.
