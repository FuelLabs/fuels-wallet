---
"fuels-wallet": patch
---

fix: The wallet reconnects to its database after Chrome closes the connection, for example when the disk runs out of space, instead of failing until the extension restarts
