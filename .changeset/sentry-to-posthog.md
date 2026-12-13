---
"fuels-wallet": patch
"@fuel-wallet/types": patch
---

chore: Error reports go to PostHog error tracking instead of Sentry. Reporting stays manual-only from the extension popup, with no analytics, pageviews, session replay or remote code. `SentryExtraErrorData` is renamed to `ErrorExtraData` and kept as a deprecated alias.
