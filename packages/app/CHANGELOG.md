# fuels-wallet

## 0.63.3

### Patch Changes

- [#2071](https://github.com/FuelLabs/fuels-wallet/pull/2071) [`255b951b`](https://github.com/FuelLabs/fuels-wallet/commit/255b951b657cbe0ce7783ae083857f506bd28635) Thanks [@nelitow](https://github.com/nelitow)! - chore: Error reports go to PostHog error tracking instead of Sentry. Reporting stays manual-only from the extension popup, with no analytics, pageviews, session replay or remote code. `SentryExtraErrorData` is renamed to `ErrorExtraData` and kept as a deprecated alias.

- Updated dependencies []:
  - @fuel-wallet/connections@0.63.3

## 0.63.2

### Patch Changes

- [#2045](https://github.com/FuelLabs/fuels-wallet/pull/2045) [`6c2a2dfc`](https://github.com/FuelLabs/fuels-wallet/commit/6c2a2dfc8c7895240061500092bc97de1c306624) Thanks [@nelitow](https://github.com/nelitow)! - fix: Assets added by a dApp keep only their name, symbol, icon and network details, and cannot reuse an asset id already in the wallet

- [#2046](https://github.com/FuelLabs/fuels-wallet/pull/2046) [`c8a05704`](https://github.com/FuelLabs/fuels-wallet/commit/c8a05704233847ed0b30158400015b1472724f34) Thanks [@nelitow](https://github.com/nelitow)! - fix: Removed networks leave the chrome.storage backup, and wallet recovery always ends with exactly one selected network

- [#2043](https://github.com/FuelLabs/fuels-wallet/pull/2043) [`b9ff98c3`](https://github.com/FuelLabs/fuels-wallet/commit/b9ff98c393e0d232f18c87ecbc8f6fe0ce28a007) Thanks [@nelitow](https://github.com/nelitow)! - fix: Only wallet pages can answer approval popups, so a web page can no longer break popups opened for other sites

- [#2041](https://github.com/FuelLabs/fuels-wallet/pull/2041) [`d4f06b7b`](https://github.com/FuelLabs/fuels-wallet/commit/d4f06b7bf1f29ef9104adaa227ab033c0a107f7e) Thanks [@nelitow](https://github.com/nelitow)! - fix: Message signing requests show and sign the same bytes: the signature popup shows the exact text, marks hidden characters such as right-to-left overrides, and shows hex for bytes that are not valid UTF-8

- [#2040](https://github.com/FuelLabs/fuels-wallet/pull/2040) [`df9d5e6b`](https://github.com/FuelLabs/fuels-wallet/commit/df9d5e6bfc37886cfef58215a27a65bcf8241e6a) Thanks [@nelitow](https://github.com/nelitow)! - fix: Sign-only transaction requests use the selected network, like send requests already do

- [#2044](https://github.com/FuelLabs/fuels-wallet/pull/2044) [`2decaf55`](https://github.com/FuelLabs/fuels-wallet/commit/2decaf55ace5aea5470ad299d72a478c396410fe) Thanks [@nelitow](https://github.com/nelitow)! - fix: A wrong saved contract ABI no longer blocks approving or viewing a transaction, which is shown without decoded calls instead

- [#2039](https://github.com/FuelLabs/fuels-wallet/pull/2039) [`7bb6f58f`](https://github.com/FuelLabs/fuels-wallet/commit/7bb6f58ffe6600dd17bfae992fb95a099e52f765) Thanks [@nelitow](https://github.com/nelitow)! - fix: Show every transfer on the transaction review when one account sends to the same address more than once

- [#2042](https://github.com/FuelLabs/fuels-wallet/pull/2042) [`c025e287`](https://github.com/FuelLabs/fuels-wallet/commit/c025e28789b53b2b3c14e41cbc6c553936d3de6e) Thanks [@nelitow](https://github.com/nelitow)! - fix: Logging out removes every vault and locks the wallet, so imported keys do not carry over to the next wallet

- Updated dependencies []:
  - @fuel-wallet/connections@0.63.2

## 0.63.1

### Patch Changes

- [#2015](https://github.com/FuelLabs/fuels-wallet/pull/2015) [`5f552c27`](https://github.com/FuelLabs/fuels-wallet/commit/5f552c27a21d3135e758f991a36be01c48cb95e7) Thanks [@nelitow](https://github.com/nelitow)! - Apply pending Dependabot security bumps: vite 6.4.1, node-forge and undici.

- [#2009](https://github.com/FuelLabs/fuels-wallet/pull/2009) [`6251c6c7`](https://github.com/FuelLabs/fuels-wallet/commit/6251c6c7553fa399fa29ac9d3be797b66cf71bfc) Thanks [@nelitow](https://github.com/nelitow)! - chore: upgrade build tooling to Turbo 2 and Biome 2

- [#2029](https://github.com/FuelLabs/fuels-wallet/pull/2029) [`5a06cd88`](https://github.com/FuelLabs/fuels-wallet/commit/5a06cd888680c1209fada69d9c286ac0b88f3678) Thanks [@nelitow](https://github.com/nelitow)! - fix: Show the Bridge to Fuel icon on the empty Activity screen

- [#2011](https://github.com/FuelLabs/fuels-wallet/pull/2011) [`f8592031`](https://github.com/FuelLabs/fuels-wallet/commit/f8592031304d9153318c53b1e5aa76ae64e677f2) Thanks [@nelitow](https://github.com/nelitow)! - Cache unknown and spam assets for 1 hour so they no longer hit the indexer on every balance refresh.

- [#2011](https://github.com/FuelLabs/fuels-wallet/pull/2011) [`f8592031`](https://github.com/FuelLabs/fuels-wallet/commit/f8592031304d9153318c53b1e5aa76ae64e677f2) Thanks [@nelitow](https://github.com/nelitow)! - Cache the verified assets list for 1 hour and only write the assets that changed, in a single database transaction.

- [#2018](https://github.com/FuelLabs/fuels-wallet/pull/2018) [`d802931a`](https://github.com/FuelLabs/fuels-wallet/commit/d802931a3cb013488400ef6cf9bea9d7bbb4399e) Thanks [@nelitow](https://github.com/nelitow)! - ci: Report CRX bundle sizes on pull requests and fail when an entry exceeds its budget

- [#2027](https://github.com/FuelLabs/fuels-wallet/pull/2027) [`44443fb6`](https://github.com/FuelLabs/fuels-wallet/commit/44443fb6b457ccb9310646a471243c5bd13d99c6) Thanks [@nelitow](https://github.com/nelitow)! - fix: Remove devnet from the chrome.storage backup and skip it during wallet recovery

- [#2013](https://github.com/FuelLabs/fuels-wallet/pull/2013) [`515b6120`](https://github.com/FuelLabs/fuels-wallet/commit/515b6120406f1d7cadbbb5ba357d5818c4bac198) Thanks [@nelitow](https://github.com/nelitow)! - perf: Check coin consolidation only when balances change, reuse the cached provider, and load ecosystem projects on demand with a capped retry.

- [#2016](https://github.com/FuelLabs/fuels-wallet/pull/2016) [`98bf69be`](https://github.com/FuelLabs/fuels-wallet/commit/98bf69be846aaad608ae96f89f8a06cc18ecc3d4) Thanks [@nelitow](https://github.com/nelitow)! - perf: Wake the background service worker less often by checking updates hourly, scheduling auto-lock at its deadline, and restoring the session only when the wallet is opened

- [#2014](https://github.com/FuelLabs/fuels-wallet/pull/2014) [`e3294786`](https://github.com/FuelLabs/fuels-wallet/commit/e3294786267cdc40c7e7f7bf4aab6e6c4c290336) Thanks [@nelitow](https://github.com/nelitow)! - perf: Write wallet backups to chrome.storage and OPFS only when their content changed, with one chrome.storage write per table.

- [#2038](https://github.com/FuelLabs/fuels-wallet/pull/2038) [`e0b0629d`](https://github.com/FuelLabs/fuels-wallet/commit/e0b0629de8c399707937611b50887ab9938ae511) Thanks [@nelitow](https://github.com/nelitow)! - fix: Deliver account and network events to idle dApps running inside iframes

- [#2027](https://github.com/FuelLabs/fuels-wallet/pull/2027) [`44443fb6`](https://github.com/FuelLabs/fuels-wallet/commit/44443fb6b457ccb9310646a471243c5bd13d99c6) Thanks [@nelitow](https://github.com/nelitow)! - fix: Deliver account and network changes to idle dApp tabs after the service worker stops

- [#2016](https://github.com/FuelLabs/fuels-wallet/pull/2016) [`98bf69be`](https://github.com/FuelLabs/fuels-wallet/commit/98bf69be846aaad608ae96f89f8a06cc18ecc3d4) Thanks [@nelitow](https://github.com/nelitow)! - perf: Shrink the content script from 642 KB to 5 KB and connect to the background only when a dApp talks to the wallet

- [#2018](https://github.com/FuelLabs/fuels-wallet/pull/2018) [`d802931a`](https://github.com/FuelLabs/fuels-wallet/commit/d802931a3cb013488400ef6cf9bea9d7bbb4399e) Thanks [@nelitow](https://github.com/nelitow)! - perf: Lazy-load wallet pages, the error report editor, and the Bako ID SDK so the popup loads less JavaScript at startup

- [#2013](https://github.com/FuelLabs/fuels-wallet/pull/2013) [`515b6120`](https://github.com/FuelLabs/fuels-wallet/commit/515b6120406f1d7cadbbb5ba357d5818c4bac198) Thanks [@nelitow](https://github.com/nelitow)! - perf: Stop re-rendering account views when a balance refresh returns unchanged data, debounce the focus refresh, and fix the hidden accounts list.

- [#2029](https://github.com/FuelLabs/fuels-wallet/pull/2029) [`5a06cd88`](https://github.com/FuelLabs/fuels-wallet/commit/5a06cd888680c1209fada69d9c286ac0b88f3678) Thanks [@nelitow](https://github.com/nelitow)! - fix: Open the wallet popup even when its saved position is off screen

- [#2014](https://github.com/FuelLabs/fuels-wallet/pull/2014) [`e3294786`](https://github.com/FuelLabs/fuels-wallet/commit/e3294786267cdc40c7e7f7bf4aab6e6c4c290336) Thanks [@nelitow](https://github.com/nelitow)! - perf: Load the newest Activity page with a single request instead of walking the whole transaction history, and cache domain-name lookups.

- [#2008](https://github.com/FuelLabs/fuels-wallet/pull/2008) [`4226503d`](https://github.com/FuelLabs/fuels-wallet/commit/4226503da3369906ab772cef2901da25b69ac3ae) Thanks [@nelitow](https://github.com/nelitow)! - chore: move test and tooling packages to devDependencies and patch critical dependency advisories

- [#2030](https://github.com/FuelLabs/fuels-wallet/pull/2030) [`330b719f`](https://github.com/FuelLabs/fuels-wallet/commit/330b719f7e09bd42affe7b09fdf0f8b35e529a68) Thanks [@nelitow](https://github.com/nelitow)! - fix: Update React Router to 6.30.6 to fix the open redirect advisories in 6.26.2

- [#2029](https://github.com/FuelLabs/fuels-wallet/pull/2029) [`5a06cd88`](https://github.com/FuelLabs/fuels-wallet/commit/5a06cd888680c1209fada69d9c286ac0b88f3678) Thanks [@nelitow](https://github.com/nelitow)! - fix: Reconnect open tabs after the extension is disabled and enabled again

- [#2029](https://github.com/FuelLabs/fuels-wallet/pull/2029) [`5a06cd88`](https://github.com/FuelLabs/fuels-wallet/commit/5a06cd888680c1209fada69d9c286ac0b88f3678) Thanks [@nelitow](https://github.com/nelitow)! - fix: Reload once when an open wallet page cannot load a page of an older build

- [#2023](https://github.com/FuelLabs/fuels-wallet/pull/2023) [`a9461dde`](https://github.com/FuelLabs/fuels-wallet/commit/a9461dde289518bbcaa5f8bdd7bfa492e31647f3) Thanks [@nelitow](https://github.com/nelitow)! - chore: Remove the deprecated devnet network; existing wallets drop it and switch to mainnet if it was selected.

- [#2024](https://github.com/FuelLabs/fuels-wallet/pull/2024) [`6d439c93`](https://github.com/FuelLabs/fuels-wallet/commit/6d439c930af3d14a4a8ec22d861dd74227406ea8) Thanks [@nelitow](https://github.com/nelitow)! - chore: Remove Storybook and the MSW browser worker it used, which also drops `mockServiceWorker.js` from the extension.

- [#2017](https://github.com/FuelLabs/fuels-wallet/pull/2017) [`b96520a0`](https://github.com/FuelLabs/fuels-wallet/commit/b96520a015e34873cbbbff6f8f974ee1e6b0e1f7) Thanks [@nelitow](https://github.com/nelitow)! - Show the recipient address error on the Send screen even when the address is entered before the network finishes loading.

- [#2014](https://github.com/FuelLabs/fuels-wallet/pull/2014) [`e3294786`](https://github.com/FuelLabs/fuels-wallet/commit/e3294786267cdc40c7e7f7bf4aab6e6c4c290336) Thanks [@nelitow](https://github.com/nelitow)! - perf: Start the Send and dApp transaction fee estimate 300 ms after the last change instead of 1000 ms.

- [#2018](https://github.com/FuelLabs/fuels-wallet/pull/2018) [`d802931a`](https://github.com/FuelLabs/fuels-wallet/commit/d802931a3cb013488400ef6cf9bea9d7bbb4399e) Thanks [@nelitow](https://github.com/nelitow)! - perf: Remove test files from the extension package, ship only the used icons, and compress the sign-up image

- [#2013](https://github.com/FuelLabs/fuels-wallet/pull/2013) [`515b6120`](https://github.com/FuelLabs/fuels-wallet/commit/515b6120406f1d7cadbbb5ba357d5818c4bac198) Thanks [@nelitow](https://github.com/nelitow)! - perf: Refresh balances every 20 s while the popup is visible, plus on tx success and unlock, instead of polling every 2 s.

- [#2011](https://github.com/FuelLabs/fuels-wallet/pull/2011) [`f8592031`](https://github.com/FuelLabs/fuels-wallet/commit/f8592031304d9153318c53b1e5aa76ae64e677f2) Thanks [@nelitow](https://github.com/nelitow)! - Stop asset icons from flickering when balances refresh.

- [#1998](https://github.com/FuelLabs/fuels-wallet/pull/1998) [`7aba974e`](https://github.com/FuelLabs/fuels-wallet/commit/7aba974e785b1809a6d2da3fcdb64a68e3b51815) Thanks [@nelitow](https://github.com/nelitow)! - fix: Workflows

- [#2025](https://github.com/FuelLabs/fuels-wallet/pull/2025) [`7609c693`](https://github.com/FuelLabs/fuels-wallet/commit/7609c693eeba2865f080bb4b7dcc6bf08b1a4f12) Thanks [@nelitow](https://github.com/nelitow)! - Fix the wallet running in a regular browser tab when another extension exposes chrome.runtime.

- Updated dependencies [[`e95c1d75`](https://github.com/FuelLabs/fuels-wallet/commit/e95c1d75dddc1a2a942ba82a51795abb6a134ca7), [`44443fb6`](https://github.com/FuelLabs/fuels-wallet/commit/44443fb6b457ccb9310646a471243c5bd13d99c6), [`98bf69be`](https://github.com/FuelLabs/fuels-wallet/commit/98bf69be846aaad608ae96f89f8a06cc18ecc3d4), [`5a06cd88`](https://github.com/FuelLabs/fuels-wallet/commit/5a06cd888680c1209fada69d9c286ac0b88f3678)]:
  - @fuel-wallet/connections@0.63.1

## 0.63.0

### Minor Changes

- [#1996](https://github.com/FuelLabs/fuels-wallet/pull/1996) [`6c910cba`](https://github.com/FuelLabs/fuels-wallet/commit/6c910cbae0b75a4d5bacefa635e747b22f1a8ac5) Thanks [@nelitow](https://github.com/nelitow)! - feat: Handle insufficient gas fee errors in the UI

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.63.0
  - @fuels/playwright-utils@0.63.0

## 0.62.3

### Patch Changes

- [#1994](https://github.com/FuelLabs/fuels-wallet/pull/1994) [`9a4db08c`](https://github.com/FuelLabs/fuels-wallet/commit/9a4db08c986511af1dbc7ab8198bccd4913beeb9) Thanks [@nelitow](https://github.com/nelitow)! - chore: bump version to trigger release with fixed Sentry auth

- Updated dependencies []:
  - @fuel-wallet/connections@0.62.3
  - @fuels/playwright-utils@0.62.3

## 0.62.2

### Patch Changes

- [#1991](https://github.com/FuelLabs/fuels-wallet/pull/1991) [`9b3431c1`](https://github.com/FuelLabs/fuels-wallet/commit/9b3431c189bf069fb879034f565efa2a53f869e9) Thanks [@nelitow](https://github.com/nelitow)! - chore: trigger release to test npm OIDC publishing

- Updated dependencies []:
  - @fuel-wallet/connections@0.62.2
  - @fuels/playwright-utils@0.62.2

## 0.62.1

### Patch Changes

- [#1989](https://github.com/FuelLabs/fuels-wallet/pull/1989) [`79fce09a`](https://github.com/FuelLabs/fuels-wallet/commit/79fce09aad23bae93746f23480a382ca1c770c74) Thanks [@nelitow](https://github.com/nelitow)! - chore: trigger release to test npm OIDC publishing

- Updated dependencies []:
  - @fuel-wallet/connections@0.62.1
  - @fuels/playwright-utils@0.62.1

## 0.62.0

### Minor Changes

- [#1986](https://github.com/FuelLabs/fuels-wallet/pull/1986) [`57218271`](https://github.com/FuelLabs/fuels-wallet/commit/57218271fb36e346a55f9ad52d391ab331cc2e15) Thanks [@nelitow](https://github.com/nelitow)! - feat: Trigger release

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.62.0
  - @fuels/playwright-utils@0.62.0

## 0.61.0

### Minor Changes

- [#1980](https://github.com/FuelLabs/fuels-wallet/pull/1980) [`d08861e1`](https://github.com/FuelLabs/fuels-wallet/commit/d08861e14b2916aba5754b75d2507b599c29e68a) Thanks [@nelitow](https://github.com/nelitow)! - feat: Update Devnet chain id

### Patch Changes

- [#1977](https://github.com/FuelLabs/fuels-wallet/pull/1977) [`242ca15d`](https://github.com/FuelLabs/fuels-wallet/commit/242ca15daeca4d5bb814680f2beb372df6471f9c) Thanks [@nelitow](https://github.com/nelitow)! - fix: Handle duplicate account names during wallet recovery

- Updated dependencies []:
  - @fuel-wallet/connections@0.61.0
  - @fuels/playwright-utils@0.61.0

## 0.60.0

### Minor Changes

- [#1974](https://github.com/FuelLabs/fuels-wallet/pull/1974) [`3fd13d65`](https://github.com/FuelLabs/fuels-wallet/commit/3fd13d658261150af632ff2b852866e545124155) Thanks [@nelitow](https://github.com/nelitow)! - feat: Add account search feature

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.60.0
  - @fuels/playwright-utils@0.60.0

## 0.59.1

### Patch Changes

- [#1966](https://github.com/FuelLabs/fuels-wallet/pull/1966) [`f307f7aa`](https://github.com/FuelLabs/fuels-wallet/commit/f307f7aae09561225b98768b66000eb27202c19b) Thanks [@nelitow](https://github.com/nelitow)! - fix: Update ecosystem image URLs

- [#1970](https://github.com/FuelLabs/fuels-wallet/pull/1970) [`22d8093b`](https://github.com/FuelLabs/fuels-wallet/commit/22d8093bc50ac6e122c45e66d0a68ae8a5afbad8) Thanks [@nelitow](https://github.com/nelitow)! - fix: Scroll in transaction screen

- [#1973](https://github.com/FuelLabs/fuels-wallet/pull/1973) [`de3d469f`](https://github.com/FuelLabs/fuels-wallet/commit/de3d469fd244f2712cc21feae155de90ef43a62b) Thanks [@nelitow](https://github.com/nelitow)! - fix: Asset List UI

- Updated dependencies []:
  - @fuel-wallet/connections@0.59.1
  - @fuels/playwright-utils@0.59.1

## 0.59.0

### Minor Changes

- [#1961](https://github.com/FuelLabs/fuels-wallet/pull/1961) [`870df416`](https://github.com/FuelLabs/fuels-wallet/commit/870df416a4b20d7f564ac4a1e6c26ae772a8ac1c) Thanks [@nelitow](https://github.com/nelitow)! - fix: Improve loading time in the transactions history by handling Bako ID errors.

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.59.0
  - @fuels/playwright-utils@0.59.0

## 0.58.1

### Patch Changes

- [#1957](https://github.com/FuelLabs/fuels-wallet/pull/1957) [`9fb8fade`](https://github.com/FuelLabs/fuels-wallet/commit/9fb8fadeae6b531e673aa7a3d586f9f623c7a170) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: update fuels to 0.102.0

- Updated dependencies [[`9fb8fade`](https://github.com/FuelLabs/fuels-wallet/commit/9fb8fadeae6b531e673aa7a3d586f9f623c7a170)]:
  - @fuels/playwright-utils@0.58.1
  - @fuel-wallet/connections@0.58.1

## 0.58.0

### Minor Changes

- [#1945](https://github.com/FuelLabs/fuels-wallet/pull/1945) [`9df54765`](https://github.com/FuelLabs/fuels-wallet/commit/9df5476507b3b1a53eca5619bbce3b9a62a067a0) Thanks [@nelitow](https://github.com/nelitow)! - fix: make personalSign support signing empty bytes

- [#1954](https://github.com/FuelLabs/fuels-wallet/pull/1954) [`bbe52918`](https://github.com/FuelLabs/fuels-wallet/commit/bbe52918447c86de883b3d8c6cbececa218e58e0) Thanks [@nelitow](https://github.com/nelitow)! - fix: disable chrome-beta tests as they don't support importing chrome extensions anymore

- [#1949](https://github.com/FuelLabs/fuels-wallet/pull/1949) [`04dba51c`](https://github.com/FuelLabs/fuels-wallet/commit/04dba51c45a8fc9e4e1bfc8c470a78ef34cdb330) Thanks [@nelitow](https://github.com/nelitow)! - fix: Wallet signature of Hashable Messages

### Patch Changes

- [#1948](https://github.com/FuelLabs/fuels-wallet/pull/1948) [`b0df7e03`](https://github.com/FuelLabs/fuels-wallet/commit/b0df7e034c52e2d27681ae7c9af2ff83b6fdfbc7) Thanks [@nelitow](https://github.com/nelitow)! - feat: Add warning for exporting seed phrase of imported private keys

- [#1955](https://github.com/FuelLabs/fuels-wallet/pull/1955) [`c4276bcd`](https://github.com/FuelLabs/fuels-wallet/commit/c4276bcd27b3ec20edafc2e836779dbf2d7dc535) Thanks [@helciofranco](https://github.com/helciofranco)! - feat: include consolidate utxo flow

- Updated dependencies [[`bbe52918`](https://github.com/FuelLabs/fuels-wallet/commit/bbe52918447c86de883b3d8c6cbececa218e58e0)]:
  - @fuels/playwright-utils@0.58.0
  - @fuel-wallet/connections@0.58.0

## 0.57.1

### Patch Changes

- [#1942](https://github.com/FuelLabs/fuels-wallet/pull/1942) [`377b497d`](https://github.com/FuelLabs/fuels-wallet/commit/377b497dc63dd879adc9512ed5522ec74f4cabf5) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: include env type

- Updated dependencies []:
  - @fuel-wallet/connections@0.57.1
  - @fuels/playwright-utils@0.57.1

## 0.57.0

### Minor Changes

- [#1936](https://github.com/FuelLabs/fuels-wallet/pull/1936) [`0275fbdd`](https://github.com/FuelLabs/fuels-wallet/commit/0275fbdd90e73435ebc99387615c4cdf518119c8) Thanks [@nelitow](https://github.com/nelitow)! - chore: Sample release note. Minor. PR 3

### Patch Changes

- [#1935](https://github.com/FuelLabs/fuels-wallet/pull/1935) [`207abdd7`](https://github.com/FuelLabs/fuels-wallet/commit/207abdd714a34c80f453a0a433fe0a504b8b1d3d) Thanks [@nelitow](https://github.com/nelitow)! - chore: Testing release of patch changes. PR 2.

- Updated dependencies [[`dae989cb`](https://github.com/FuelLabs/fuels-wallet/commit/dae989cbda6edd4eeb5d8712a342950d43e2a8db)]:
  - @fuel-wallet/connections@0.57.0
  - @fuels/playwright-utils@0.57.0

## 0.56.1

### Patch Changes

- [#1928](https://github.com/FuelLabs/fuels-wallet/pull/1928) [`c68c4cea`](https://github.com/FuelLabs/fuels-wallet/commit/c68c4cea9b003a0803c0159b240e0b1b89be2be7) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: create migration to convert old addresses with bech32

- Updated dependencies []:
  - @fuel-wallet/connections@0.56.1
  - @fuels/playwright-utils@0.56.1

## 0.56.0

### Minor Changes

- [#1927](https://github.com/FuelLabs/fuels-wallet/pull/1927) [`8da89993`](https://github.com/FuelLabs/fuels-wallet/commit/8da89993e4ca64b954df4cf78844a3232862c937) Thanks [@nelitow](https://github.com/nelitow)! - feat: add support for dapps to sign transactions using Fuel Wallet, without sending them to the network.

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.56.0
  - @fuels/playwright-utils@0.56.0

## 0.55.3

### Patch Changes

- [#1920](https://github.com/FuelLabs/fuels-wallet/pull/1920) [`f481b115`](https://github.com/FuelLabs/fuels-wallet/commit/f481b1152d58d5eed62e799c1889bc320e62d4f9) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: update to `fuels@0.100.6`

- [#1920](https://github.com/FuelLabs/fuels-wallet/pull/1920) [`f481b115`](https://github.com/FuelLabs/fuels-wallet/commit/f481b1152d58d5eed62e799c1889bc320e62d4f9) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: wait for preconf before returning tx to dapp

- Updated dependencies [[`f481b115`](https://github.com/FuelLabs/fuels-wallet/commit/f481b1152d58d5eed62e799c1889bc320e62d4f9)]:
  - @fuels/playwright-utils@0.55.3
  - @fuel-wallet/connections@0.55.3

## 0.55.2

### Patch Changes

- [#1916](https://github.com/FuelLabs/fuels-wallet/pull/1916) [`4b38db67`](https://github.com/FuelLabs/fuels-wallet/commit/4b38db67124a627e478ba302998567c609ab0055) Thanks [@nelitow](https://github.com/nelitow)! - fix: include dryRun before showing transaction on approval screen coming from dapp

- Updated dependencies []:
  - @fuel-wallet/connections@0.55.2
  - @fuels/playwright-utils@0.55.2

## 0.55.1

### Patch Changes

- [#1911](https://github.com/FuelLabs/fuels-wallet/pull/1911) [`e29d09a4`](https://github.com/FuelLabs/fuels-wallet/commit/e29d09a4a329add71c8f830595c22772e75da87d) Thanks [@nelitow](https://github.com/nelitow)! - fix: Rely on TS-SDK to define fee of a maximum balance transaction

- [#1914](https://github.com/FuelLabs/fuels-wallet/pull/1914) [`ee88a271`](https://github.com/FuelLabs/fuels-wallet/commit/ee88a27193886818237a90b99db6415986701170) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: support hashable messages that are bytes only

- Updated dependencies []:
  - @fuel-wallet/connections@0.55.1
  - @fuels/playwright-utils@0.55.1

## 0.55.0

### Minor Changes

- [#1904](https://github.com/FuelLabs/fuels-wallet/pull/1904) [`6dea2d0a`](https://github.com/FuelLabs/fuels-wallet/commit/6dea2d0a6f4e58ab848b11756767baa81b7a893e) Thanks [@Vitosoaresp](https://github.com/Vitosoaresp)! - feat: Add integration with BakoID in "Send" and "TransactionView" screens

- [#1894](https://github.com/FuelLabs/fuels-wallet/pull/1894) [`2ed8e18c`](https://github.com/FuelLabs/fuels-wallet/commit/2ed8e18c67f6ef55d63a134e6e14ae4eebcbee93) Thanks [@nelitow](https://github.com/nelitow)! - fix: Blinking error feedback in the send screen.

- [#1897](https://github.com/FuelLabs/fuels-wallet/pull/1897) [`620a358c`](https://github.com/FuelLabs/fuels-wallet/commit/620a358c2e9458a6d4b254b38c3b260901baf969) Thanks [@nelitow](https://github.com/nelitow)! - feat: Added a transaction verification step that makes sure the transaction being viewed is the same as the one being signed.

- [#1899](https://github.com/FuelLabs/fuels-wallet/pull/1899) [`0ca3d69a`](https://github.com/FuelLabs/fuels-wallet/commit/0ca3d69a01209e7a3b7d8d93a14ed82184385925) Thanks [@nelitow](https://github.com/nelitow)! - Enable the signature of HashableMessages

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.55.0
  - @fuels/playwright-utils@0.55.0

## 0.54.0

### Minor Changes

- [#1901](https://github.com/FuelLabs/fuels-wallet/pull/1901) [`72a8b10f`](https://github.com/FuelLabs/fuels-wallet/commit/72a8b10f7d52c9ea0e0b75b4da469f4820c5cd07) Thanks [@nelitow](https://github.com/nelitow)! - chore: Fixes audit vulnerabilities.

- [#1898](https://github.com/FuelLabs/fuels-wallet/pull/1898) [`9095d38b`](https://github.com/FuelLabs/fuels-wallet/commit/9095d38bab19936323e55dfe5444f6f632e12fc9) Thanks [@nelitow](https://github.com/nelitow)! - feat: Now the wallet navigates back to home when clicking back after sending a transaction.

- [#1900](https://github.com/FuelLabs/fuels-wallet/pull/1900) [`47ca379c`](https://github.com/FuelLabs/fuels-wallet/commit/47ca379c56705bfd802e82aa9e97f4e057b57d63) Thanks [@nelitow](https://github.com/nelitow)! - fix: on transaction screen, very large amounts will not be cut anymore.

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.54.0
  - @fuels/playwright-utils@0.54.0

## 0.53.0

### Minor Changes

- [#1892](https://github.com/FuelLabs/fuels-wallet/pull/1892) [`61d27822`](https://github.com/FuelLabs/fuels-wallet/commit/61d27822053d35647d1cd775f5ec4ae855e36b59) Thanks [@nelitow](https://github.com/nelitow)! - Adjust balance feature for accounts with over 100 assets.

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.53.0
  - @fuels/playwright-utils@0.53.0

## 0.52.0

### Minor Changes

- [#1886](https://github.com/FuelLabs/fuels-wallet/pull/1886) [`b080e659`](https://github.com/FuelLabs/fuels-wallet/commit/b080e65952f69936bd73b49b79615f17f625c73d) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: update copies through the application

### Patch Changes

- [#1891](https://github.com/FuelLabs/fuels-wallet/pull/1891) [`205822f1`](https://github.com/FuelLabs/fuels-wallet/commit/205822f18b38f19e0204023d62f5cfcc455fd0fa) Thanks [@nelitow](https://github.com/nelitow)! - feat: update transaction copy to consider past/present tense

- [#1885](https://github.com/FuelLabs/fuels-wallet/pull/1885) [`7523b819`](https://github.com/FuelLabs/fuels-wallet/commit/7523b819522befeaac7a605c469498d3642892f8) Thanks [@nelitow](https://github.com/nelitow)! - Add USD values for known tokens.

- Updated dependencies [[`b080e659`](https://github.com/FuelLabs/fuels-wallet/commit/b080e65952f69936bd73b49b79615f17f625c73d)]:
  - @fuels/playwright-utils@0.52.0
  - @fuel-wallet/connections@0.52.0

## 0.51.1

### Patch Changes

- [#1879](https://github.com/FuelLabs/fuels-wallet/pull/1879) [`abb9a79f`](https://github.com/FuelLabs/fuels-wallet/commit/abb9a79f22cf1814ee16788b78723cf3b8567fbb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: show Withdraw operation when it has MESSAGE_OUT receipt + improve order of assets in Send Page

- Updated dependencies []:
  - @fuel-wallet/connections@0.51.1
  - @fuels/playwright-utils@0.51.1

## 0.51.0

### Minor Changes

- [#1787](https://github.com/FuelLabs/fuels-wallet/pull/1787) [`180153bb`](https://github.com/FuelLabs/fuels-wallet/commit/180153bb2bdb884cf2cef6abc4e0a422c93cc262) Thanks [@nelitow](https://github.com/nelitow)! - New transaction summary view

### Patch Changes

- [#1871](https://github.com/FuelLabs/fuels-wallet/pull/1871) [`5b5bfde9`](https://github.com/FuelLabs/fuels-wallet/commit/5b5bfde95aa9eac92865094f935f555266fc9cdd) Thanks [@nelitow](https://github.com/nelitow)! - Show NFT images in the asset list.

- [#1870](https://github.com/FuelLabs/fuels-wallet/pull/1870) [`01202223`](https://github.com/FuelLabs/fuels-wallet/commit/012022232d70a2c2e5cd51a99725d8dafd85a9ed) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: upgrade to fuels 0.100.0 + optimize transaction approval screen

- Updated dependencies [[`01202223`](https://github.com/FuelLabs/fuels-wallet/commit/012022232d70a2c2e5cd51a99725d8dafd85a9ed)]:
  - @fuels/playwright-utils@0.51.0
  - @fuel-wallet/connections@0.51.0

## 0.50.2

### Patch Changes

- [#1866](https://github.com/FuelLabs/fuels-wallet/pull/1866) [`4c201edf`](https://github.com/FuelLabs/fuels-wallet/commit/4c201edfd39b57dd0cae37da84a780e66afd99fa) Thanks [@helciofranco](https://github.com/helciofranco)! - fix: improve precision handling for USD conversion with really low rates (e.g. 0.0000007427)

- Updated dependencies []:
  - @fuel-wallet/connections@0.50.2
  - @fuels/playwright-utils@0.50.2

## 0.50.1

### Patch Changes

- [#1852](https://github.com/FuelLabs/fuels-wallet/pull/1852) [`52a635aa`](https://github.com/FuelLabs/fuels-wallet/commit/52a635aaa176c7cca169ad50e5ae3d80643eec4c) Thanks [@arthurgeron](https://github.com/arthurgeron)! - test: improve timeout handling and page navigation in e2e tests

- [#1863](https://github.com/FuelLabs/fuels-wallet/pull/1863) [`f82963e1`](https://github.com/FuelLabs/fuels-wallet/commit/f82963e1c0cc47b715085a5a95cacebdc9573a94) Thanks [@helciofranco](https://github.com/helciofranco)! - fix: improve precision handling for USD conversion with low rates (e.g. $0.0123)

- Updated dependencies []:
  - @fuel-wallet/connections@0.50.1
  - @fuels/playwright-utils@0.50.1

## 0.50.0

### Minor Changes

- [#1794](https://github.com/FuelLabs/fuels-wallet/pull/1794) [`23369813`](https://github.com/FuelLabs/fuels-wallet/commit/23369813cc0cb40d369f72ab4e4c387301efd13d) Thanks [@arthurgeron](https://github.com/arthurgeron)! - feat: performance improvement from rework on send transaction machine flows

### Patch Changes

- [#1848](https://github.com/FuelLabs/fuels-wallet/pull/1848) [`9fbe9625`](https://github.com/FuelLabs/fuels-wallet/commit/9fbe9625ec6f8c0c85311ba52e3a6cb971cd9019) Thanks [@arthurgeron](https://github.com/arthurgeron)! - chore: remove label in loading state

- [#1850](https://github.com/FuelLabs/fuels-wallet/pull/1850) [`195eca55`](https://github.com/FuelLabs/fuels-wallet/commit/195eca55e191e37b303bf9b3828d2ebebd96a76d) Thanks [@helciofranco](https://github.com/helciofranco)! - chore: remove 'Account created' toast.

- [#1850](https://github.com/FuelLabs/fuels-wallet/pull/1850) [`195eca55`](https://github.com/FuelLabs/fuels-wallet/commit/195eca55e191e37b303bf9b3828d2ebebd96a76d) Thanks [@helciofranco](https://github.com/helciofranco)! - fix: image size for assets with and without an icon.

- Updated dependencies [[`23369813`](https://github.com/FuelLabs/fuels-wallet/commit/23369813cc0cb40d369f72ab4e4c387301efd13d)]:
  - @fuels/playwright-utils@0.50.0
  - @fuel-wallet/connections@0.50.0

## 0.49.0

### Minor Changes

- [#1774](https://github.com/FuelLabs/fuels-wallet/pull/1774) [`32950ceb`](https://github.com/FuelLabs/fuels-wallet/commit/32950cebefc5e207f6c746bed10aa4daa72cef62) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fuel SDK updated to 0.98.0, breaking changes (e.g. Provide.create, async provider calls, removal of AbstractAddress) are covered. Read [here](https://github.com/fuellabs/fuels-ts/releases/tag/v0.98.0) for more info.

### Patch Changes

- [#1774](https://github.com/FuelLabs/fuels-wallet/pull/1774) [`32950ceb`](https://github.com/FuelLabs/fuels-wallet/commit/32950cebefc5e207f6c746bed10aa4daa72cef62) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Gasless transactions are now supported via the `skipCustomFee` param

- [#1799](https://github.com/FuelLabs/fuels-wallet/pull/1799) [`118f4f44`](https://github.com/FuelLabs/fuels-wallet/commit/118f4f4467f1ce8bb267e18a207c298c50c061b9) Thanks [@arthurgeron](https://github.com/arthurgeron)! - feat: send common errors automatically, instead of asking user to review

- Updated dependencies [[`32950ceb`](https://github.com/FuelLabs/fuels-wallet/commit/32950cebefc5e207f6c746bed10aa4daa72cef62), [`32950ceb`](https://github.com/FuelLabs/fuels-wallet/commit/32950cebefc5e207f6c746bed10aa4daa72cef62)]:
  - @fuel-wallet/connections@0.49.0
  - @fuels/playwright-utils@0.49.0

## 0.48.3

### Patch Changes

- Updated dependencies [[`58797edd`](https://github.com/FuelLabs/fuels-wallet/commit/58797eddf31deb94c89da335423ca73d4f852627)]:
  - @fuels/playwright-utils@0.48.3
  - @fuel-wallet/connections@0.48.3

## 0.48.2

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.48.2
  - @fuels/playwright-utils@0.48.2

## 0.48.1

### Patch Changes

- [#1829](https://github.com/FuelLabs/fuels-wallet/pull/1829) [`72366976`](https://github.com/FuelLabs/fuels-wallet/commit/723669768e9f3a28643364e42ebc0fa49f66385b) Thanks [@arthurgeron](https://github.com/arthurgeron)! - fix: nft list getting cut off

- Updated dependencies []:
  - @fuel-wallet/connections@0.48.1
  - @fuels/playwright-utils@0.48.1

## 0.48.0

### Major Changes

- [#1784](https://github.com/FuelLabs/fuels-wallet/pull/1784) [`b3aa7cec`](https://github.com/FuelLabs/fuels-wallet/commit/b3aa7cec50bd141d336528062e60026688464373) Thanks [@Dhanraj30](https://github.com/Dhanraj30)! - chore: make address checksummed on Receive Page

### Minor Changes

- [#1810](https://github.com/FuelLabs/fuels-wallet/pull/1810) [`5ab72e4f`](https://github.com/FuelLabs/fuels-wallet/commit/5ab72e4f868d1499517d60ad9c8855be163b5c81) Thanks [@arthurgeron](https://github.com/arthurgeron)! - feat: prevent users from importing public keys as private

### Patch Changes

- [#1788](https://github.com/FuelLabs/fuels-wallet/pull/1788) [`fd1e342a`](https://github.com/FuelLabs/fuels-wallet/commit/fd1e342a81041aa6fed925df9c45449cb3946e00) Thanks [@arthurgeron](https://github.com/arthurgeron)! - feat: show token value converted to USD

- [#1814](https://github.com/FuelLabs/fuels-wallet/pull/1814) [`44cb7823`](https://github.com/FuelLabs/fuels-wallet/commit/44cb7823a43c78a36358927a9caee7152d12b196) Thanks [@nelitow](https://github.com/nelitow)! - Audit package updates

- [#1813](https://github.com/FuelLabs/fuels-wallet/pull/1813) [`1bca7e3c`](https://github.com/FuelLabs/fuels-wallet/commit/1bca7e3cc5e339b855cca2e2b8e3c3af1cbbd157) Thanks [@arthurgeron](https://github.com/arthurgeron)! - feat: use adf version of pnpm

- [#1802](https://github.com/FuelLabs/fuels-wallet/pull/1802) [`37a5c22b`](https://github.com/FuelLabs/fuels-wallet/commit/37a5c22b69ba48eabf20e033f166b3c5228cff98) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: upgrade checkout action to v4 + remove chainInfo machine

- [#1805](https://github.com/FuelLabs/fuels-wallet/pull/1805) [`f653d59f`](https://github.com/FuelLabs/fuels-wallet/commit/f653d59f1678c04641dea923a7ac9ed02e365d47) Thanks [@arthurgeron](https://github.com/arthurgeron)! - fix: jest unit tests

- Updated dependencies []:
  - @fuel-wallet/connections@0.48.0
  - @fuels/playwright-utils@0.48.0

## 0.47.1

### Patch Changes

- [#1760](https://github.com/FuelLabs/fuels-wallet/pull/1760) [`5399a354`](https://github.com/FuelLabs/fuels-wallet/commit/5399a3544f3203df689649e2d5bc4bd7a0ded988) Thanks [@Dhanraj30](https://github.com/Dhanraj30)! - Fixing display of long recipient names

- [#1783](https://github.com/FuelLabs/fuels-wallet/pull/1783) [`5680b65b`](https://github.com/FuelLabs/fuels-wallet/commit/5680b65b8bf09c42eadc4a5342bdae905c577351) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: make send screen flows more stable by relying less on form changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.47.1
  - @fuels/playwright-utils@0.47.1

## 0.47.0

### Minor Changes

- [#1764](https://github.com/FuelLabs/fuels-wallet/pull/1764) [`d81ee482`](https://github.com/FuelLabs/fuels-wallet/commit/d81ee48208e5329144d87c5f84b9a37da7c2a036) Thanks [@helciofranco](https://github.com/helciofranco)! - Add current account connection status to the header

- [#1762](https://github.com/FuelLabs/fuels-wallet/pull/1762) [`2460beef`](https://github.com/FuelLabs/fuels-wallet/commit/2460beef713767c8af178075e85630fba3468c52) Thanks [@helciofranco](https://github.com/helciofranco)! - Add a separate NFTs tab to the home screen.

- [#1710](https://github.com/FuelLabs/fuels-wallet/pull/1710) [`4c530078`](https://github.com/FuelLabs/fuels-wallet/commit/4c530078ca2d252e7f5f8db9ffb779c775e5122b) Thanks [@nelitow](https://github.com/nelitow)! - Improve handling of custom assets.

### Patch Changes

- [#1778](https://github.com/FuelLabs/fuels-wallet/pull/1778) [`6ddb0014`](https://github.com/FuelLabs/fuels-wallet/commit/6ddb0014464f9e536c32b4b5eeedccaa93c6befb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: review button entering on loading state after getting ready to approve

- [#1725](https://github.com/FuelLabs/fuels-wallet/pull/1725) [`28628cbd`](https://github.com/FuelLabs/fuels-wallet/commit/28628cbda88d249c67a49fa0ed44fbf1d6e83267) Thanks [@nelitow](https://github.com/nelitow)! - Allow editing network name when adding.

- [#1778](https://github.com/FuelLabs/fuels-wallet/pull/1778) [`6ddb0014`](https://github.com/FuelLabs/fuels-wallet/commit/6ddb0014464f9e536c32b4b5eeedccaa93c6befb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: remove intentional longer loading states to avoid blinking.

- Updated dependencies []:
  - @fuel-wallet/connections@0.47.0
  - @fuels/playwright-utils@0.47.0

## 0.46.1

### Patch Changes

- [#1753](https://github.com/FuelLabs/fuels-wallet/pull/1753) [`22975202`](https://github.com/FuelLabs/fuels-wallet/commit/22975202ae37ca941f27df825bdea11905cf3ddb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: remove comment

- Updated dependencies []:
  - @fuel-wallet/connections@0.46.1
  - @fuels/playwright-utils@0.46.1

## 0.46.0

### Minor Changes

- [#1749](https://github.com/FuelLabs/fuels-wallet/pull/1749) [`9cb81db2`](https://github.com/FuelLabs/fuels-wallet/commit/9cb81db28009f9879f31eefefe0e08f806bae5f2) Thanks [@helciofranco](https://github.com/helciofranco)! - Add contract logos and names to the transaction screen for better UX.

### Patch Changes

- [#1748](https://github.com/FuelLabs/fuels-wallet/pull/1748) [`cc953d4f`](https://github.com/FuelLabs/fuels-wallet/commit/cc953d4f62402895970140d243a3832a374aaa46) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: clean opfs when logging out

- Updated dependencies []:
  - @fuel-wallet/connections@0.46.0
  - @fuels/playwright-utils@0.46.0

## 0.45.0

### Minor Changes

- [#1741](https://github.com/FuelLabs/fuels-wallet/pull/1741) [`197d1758`](https://github.com/FuelLabs/fuels-wallet/commit/197d1758701392bf7ab9efc97fbed3ca8d9ac567) Thanks [@nelitow](https://github.com/nelitow)! - Update @fuels packages to implement localStorage fix.

### Patch Changes

- [#1718](https://github.com/FuelLabs/fuels-wallet/pull/1718) [`7fcfee7d`](https://github.com/FuelLabs/fuels-wallet/commit/7fcfee7d8fb53259a8abd2f3843c951fcb03e865) Thanks [@nelitow](https://github.com/nelitow)! - Update E2E setup

- [#1742](https://github.com/FuelLabs/fuels-wallet/pull/1742) [`4bd6e86b`](https://github.com/FuelLabs/fuels-wallet/commit/4bd6e86b370d17692da72ff91c2b28cb64a21c2c) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: add OPFS backup

- Updated dependencies [[`197d1758`](https://github.com/FuelLabs/fuels-wallet/commit/197d1758701392bf7ab9efc97fbed3ca8d9ac567)]:
  - @fuels/playwright-utils@0.45.0
  - @fuel-wallet/connections@0.45.0

## 0.44.1

### Patch Changes

- [#1713](https://github.com/FuelLabs/fuels-wallet/pull/1713) [`ed5aaddc`](https://github.com/FuelLabs/fuels-wallet/commit/ed5aaddc225d5aa6817b0f637d1a979d5ef77095) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - refactor: accountMachine should not handle isLogged operations and should not have parallel states running

- [#1713](https://github.com/FuelLabs/fuels-wallet/pull/1713) [`ed5aaddc`](https://github.com/FuelLabs/fuels-wallet/commit/ed5aaddc225d5aa6817b0f637d1a979d5ef77095) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - set isLogged when opening the db

- [#1713](https://github.com/FuelLabs/fuels-wallet/pull/1713) [`ed5aaddc`](https://github.com/FuelLabs/fuels-wallet/commit/ed5aaddc225d5aa6817b0f637d1a979d5ef77095) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: cleaning now waits for localStorage

- Updated dependencies []:
  - @fuel-wallet/connections@0.44.1
  - @fuels/playwright-utils@0.44.1

## 0.44.0

### Minor Changes

- [#1700](https://github.com/FuelLabs/fuels-wallet/pull/1700) [`be181de6`](https://github.com/FuelLabs/fuels-wallet/commit/be181de610d15f18efa977e183d449ae3f871c54) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: implemented recoverWallet method and in case of disaster recover it

- [#1700](https://github.com/FuelLabs/fuels-wallet/pull/1700) [`be181de6`](https://github.com/FuelLabs/fuels-wallet/commit/be181de610d15f18efa977e183d449ae3f871c54) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: synchronize db with chrome storage

- [#1700](https://github.com/FuelLabs/fuels-wallet/pull/1700) [`be181de6`](https://github.com/FuelLabs/fuels-wallet/commit/be181de610d15f18efa977e183d449ae3f871c54) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: create new database and table (outside of react) to identify if only dexiedb database is breaking

- [#1700](https://github.com/FuelLabs/fuels-wallet/pull/1700) [`be181de6`](https://github.com/FuelLabs/fuels-wallet/commit/be181de610d15f18efa977e183d449ae3f871c54) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: report to sentry when there's a recover happening

### Patch Changes

- [#1695](https://github.com/FuelLabs/fuels-wallet/pull/1695) [`89454569`](https://github.com/FuelLabs/fuels-wallet/commit/8945456956dcf4117d1ca0f01ab91c504bb1095e) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed setup page not finding some local assets

- [#1691](https://github.com/FuelLabs/fuels-wallet/pull/1691) [`33f3d77a`](https://github.com/FuelLabs/fuels-wallet/commit/33f3d77ac8b5bf53be33963e1df3e1a03450b731) Thanks [@nelitow](https://github.com/nelitow)! - ### Changed

  Updated nanoid to the latest versions for better performance and security.

- [#1692](https://github.com/FuelLabs/fuels-wallet/pull/1692) [`473067c9`](https://github.com/FuelLabs/fuels-wallet/commit/473067c9c3c442b3f51f28c10b99edd1827f1cad) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Updated Biome to 1.9.4 and fixed lint errors.

- [#1639](https://github.com/FuelLabs/fuels-wallet/pull/1639) [`b0b5f2f5`](https://github.com/FuelLabs/fuels-wallet/commit/b0b5f2f529fe0c9844fa35d41c8f18d0978ca151) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed wallet not loading correctly in local environment on Chrome 130+

- [#1704](https://github.com/FuelLabs/fuels-wallet/pull/1704) [`55606980`](https://github.com/FuelLabs/fuels-wallet/commit/55606980a9204d6f21fbb8c290b9b1c6ba2e7dcf) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: reduce reported data to sentry

- [#1696](https://github.com/FuelLabs/fuels-wallet/pull/1696) [`8b68c21e`](https://github.com/FuelLabs/fuels-wallet/commit/8b68c21e39e7b5b0fbb9791c7d306d536a6d37ad) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fix exception when injecting content in the hello page

- [#1695](https://github.com/FuelLabs/fuels-wallet/pull/1695) [`89454569`](https://github.com/FuelLabs/fuels-wallet/commit/8945456956dcf4117d1ca0f01ab91c504bb1095e) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Upgrade Vite to V6 major

- [#1694](https://github.com/FuelLabs/fuels-wallet/pull/1694) [`cfcf2209`](https://github.com/FuelLabs/fuels-wallet/commit/cfcf220966cafc9bf7cd8861f0421a7560315365) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: update 'dev:crx' script to use default env

- Updated dependencies [[`473067c9`](https://github.com/FuelLabs/fuels-wallet/commit/473067c9c3c442b3f51f28c10b99edd1827f1cad), [`55606980`](https://github.com/FuelLabs/fuels-wallet/commit/55606980a9204d6f21fbb8c290b9b1c6ba2e7dcf)]:
  - @fuels/playwright-utils@0.44.0
  - @fuel-wallet/connections@0.44.0

## 0.43.0

### Minor Changes

- [#1690](https://github.com/FuelLabs/fuels-wallet/pull/1690) [`ae328042`](https://github.com/FuelLabs/fuels-wallet/commit/ae32804241da0ea017a768a6b9bef90e6d7015f6) Thanks [@helciofranco](https://github.com/helciofranco)! - Allow pasting passwords in the "Confirm Password" step during wallet creation.

- [#1681](https://github.com/FuelLabs/fuels-wallet/pull/1681) [`6121fab6`](https://github.com/FuelLabs/fuels-wallet/commit/6121fab6af755256edddff189aa43c27ca7c5efa) Thanks [@helciofranco](https://github.com/helciofranco)! - Show asset name, decimals and NFT badge when approving a transaction.

### Patch Changes

- [#1680](https://github.com/FuelLabs/fuels-wallet/pull/1680) [`21eb5cd8`](https://github.com/FuelLabs/fuels-wallet/commit/21eb5cd8699002d7d46c57432f6c9e3cfa89ea03) Thanks [@helciofranco](https://github.com/helciofranco)! - Fixed amount display for large values when reviewing a transaction request.

- [#1684](https://github.com/FuelLabs/fuels-wallet/pull/1684) [`882f3ea3`](https://github.com/FuelLabs/fuels-wallet/commit/882f3ea36ae4167e4b8c563e2c3734b01dbf0c17) Thanks [@helciofranco](https://github.com/helciofranco)! - Fire event to dApps when editing connections on the Fuel Wallet.

- [#1683](https://github.com/FuelLabs/fuels-wallet/pull/1683) [`a7e6e48b`](https://github.com/FuelLabs/fuels-wallet/commit/a7e6e48bb0eec410b38a262486a3f2860466a738) Thanks [@helciofranco](https://github.com/helciofranco)! - Fix feedback when user has insufficient ETH to cover fees.

- [#1685](https://github.com/FuelLabs/fuels-wallet/pull/1685) [`771962b6`](https://github.com/FuelLabs/fuels-wallet/commit/771962b6d1c41a3985523524e17961d625e85c3b) Thanks [@helciofranco](https://github.com/helciofranco)! - Reset auto-lock timer if the Wallet is opened.

- [#1683](https://github.com/FuelLabs/fuels-wallet/pull/1683) [`a7e6e48b`](https://github.com/FuelLabs/fuels-wallet/commit/a7e6e48bb0eec410b38a262486a3f2860466a738) Thanks [@helciofranco](https://github.com/helciofranco)! - Fix large amounts breaking the UI on the homescreen.

- Updated dependencies []:
  - @fuel-wallet/connections@0.43.0
  - @fuels/playwright-utils@0.43.0

## 0.42.3

### Patch Changes

- [#1672](https://github.com/FuelLabs/fuels-wallet/pull/1672) [`e187dc50`](https://github.com/FuelLabs/fuels-wallet/commit/e187dc50a03fd0e42b7ab85a792b97b9fb23a021) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: change title/button text of Approve transaction screen

- Updated dependencies []:
  - @fuel-wallet/connections@0.42.3
  - @fuels/playwright-utils@0.42.3

## 0.42.2

### Patch Changes

- [#1667](https://github.com/FuelLabs/fuels-wallet/pull/1667) [`45de3e1f`](https://github.com/FuelLabs/fuels-wallet/commit/45de3e1f1fa5bd8638c39622f49f6a64a2e74d1d) Thanks [@rodrigobranas](https://github.com/rodrigobranas)! - fix wallet reset when fetch account returns undefined

- Updated dependencies []:
  - @fuel-wallet/connections@0.42.2
  - @fuels/playwright-utils@0.42.2

## 0.42.1

### Patch Changes

- [#1657](https://github.com/FuelLabs/fuels-wallet/pull/1657) [`2e3fa771`](https://github.com/FuelLabs/fuels-wallet/commit/2e3fa7712050ff5ebb8c136543dde4b027da3cc1) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: hotfix for not allowing send to ANY asset address

- Updated dependencies []:
  - @fuel-wallet/connections@0.42.1
  - @fuels/playwright-utils@0.42.1

## 0.42.0

### Minor Changes

- [#1655](https://github.com/FuelLabs/fuels-wallet/pull/1655) [`4e3be5dc`](https://github.com/FuelLabs/fuels-wallet/commit/4e3be5dc04b7f0214d2a368994df5f886dccdce2) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Support SRC-7, 9 nft asset data.

### Patch Changes

- [#1655](https://github.com/FuelLabs/fuels-wallet/pull/1655) [`4e3be5dc`](https://github.com/FuelLabs/fuels-wallet/commit/4e3be5dc04b7f0214d2a368994df5f886dccdce2) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fetch and display NFT data directly from indexer.

- [#1646](https://github.com/FuelLabs/fuels-wallet/pull/1646) [`8c9edd37`](https://github.com/FuelLabs/fuels-wallet/commit/8c9edd3785d77a510519d1a50b290e8c67a17b21) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed IndexDB randomly rejecting TXs and or failing to open

- [#1646](https://github.com/FuelLabs/fuels-wallet/pull/1646) [`8c9edd37`](https://github.com/FuelLabs/fuels-wallet/commit/8c9edd3785d77a510519d1a50b290e8c67a17b21) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Remove manual reload of wallet on integrity check fail

- [#1655](https://github.com/FuelLabs/fuels-wallet/pull/1655) [`4e3be5dc`](https://github.com/FuelLabs/fuels-wallet/commit/4e3be5dc04b7f0214d2a368994df5f886dccdce2) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixes intermittent long loading state on the wallet

- [#1646](https://github.com/FuelLabs/fuels-wallet/pull/1646) [`8c9edd37`](https://github.com/FuelLabs/fuels-wallet/commit/8c9edd3785d77a510519d1a50b290e8c67a17b21) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Upgrade Dexie to V4

- [#1646](https://github.com/FuelLabs/fuels-wallet/pull/1646) [`8c9edd37`](https://github.com/FuelLabs/fuels-wallet/commit/8c9edd3785d77a510519d1a50b290e8c67a17b21) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed error where Dexie would allow insertion of entries with duplicate primary keys/ids.

- Updated dependencies [[`8c9edd37`](https://github.com/FuelLabs/fuels-wallet/commit/8c9edd3785d77a510519d1a50b290e8c67a17b21)]:
  - @fuels/playwright-utils@0.42.0
  - @fuel-wallet/connections@0.42.0

## 0.41.1

### Patch Changes

- [#1648](https://github.com/FuelLabs/fuels-wallet/pull/1648) [`e63d6eba`](https://github.com/FuelLabs/fuels-wallet/commit/e63d6ebaecf68340e2b0cd690056cea2bd317b29) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: improve nft support + dont allow sending funds to assetId address

- Updated dependencies []:
  - @fuel-wallet/connections@0.41.1
  - @fuels/playwright-utils@0.41.1

## 0.41.0

### Minor Changes

- [#1629](https://github.com/FuelLabs/fuels-wallet/pull/1629) [`8a20dded`](https://github.com/FuelLabs/fuels-wallet/commit/8a20ddedbebe2c49c985d414766f2307e275db8b) Thanks [@rodrigobranas](https://github.com/rodrigobranas)! - added SRC20 custom assets name, symbol and decimal resolve from indexer

### Patch Changes

- [#1635](https://github.com/FuelLabs/fuels-wallet/pull/1635) [`448d6db2`](https://github.com/FuelLabs/fuels-wallet/commit/448d6db2f7ecf8dd53fd90c755b821aa1e4d0619) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Require chainId on add network

- Updated dependencies []:
  - @fuel-wallet/connections@0.41.0

## 0.40.1

### Patch Changes

- [#1617](https://github.com/FuelLabs/fuels-wallet/pull/1617) [`3e754563`](https://github.com/FuelLabs/fuels-wallet/commit/3e75456306e43b2c6edf23869667d3dc1b54bfef) Thanks [@luizstacio](https://github.com/luizstacio)! - fix chrome runtim loader

- Updated dependencies []:
  - @fuel-wallet/connections@0.40.1

## 0.40.0

### Minor Changes

- [#1611](https://github.com/FuelLabs/fuels-wallet/pull/1611) [`5cf00d8d`](https://github.com/FuelLabs/fuels-wallet/commit/5cf00d8dab50802cd8f5f35213833f21cf779537) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: update networks more simply

### Patch Changes

- [#1612](https://github.com/FuelLabs/fuels-wallet/pull/1612) [`3a6f00a4`](https://github.com/FuelLabs/fuels-wallet/commit/3a6f00a45781a9f2a8f4b524cd561312f6cf1653) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Updated TOS

- Updated dependencies []:
  - @fuel-wallet/connections@0.40.0

## 0.39.0

### Minor Changes

- [#1551](https://github.com/FuelLabs/fuels-wallet/pull/1551) [`fc87b6f3`](https://github.com/FuelLabs/fuels-wallet/commit/fc87b6f3c6bfcfa506c77f2f7365f2637fb2df77) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Upgrade Database to Version 23 with Network Adjustments

  • Added mainnet network to default networks in DB versioning.
  • Set the mainnet network as the selected network by default.
  Remove Feature Flag Logic

  • Eliminated obsolete feature flag functions related to network URLs.
  Simplify Auto-Update Mechanism

  • Removed unnecessary alarms and background tasks for network creation.

### Patch Changes

- [#1610](https://github.com/FuelLabs/fuels-wallet/pull/1610) [`320dec04`](https://github.com/FuelLabs/fuels-wallet/commit/320dec047637dec9add7f283998ee56f86cc15b1) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed e2e send transaction flaky test

- [#1551](https://github.com/FuelLabs/fuels-wallet/pull/1551) [`fc87b6f3`](https://github.com/FuelLabs/fuels-wallet/commit/fc87b6f3c6bfcfa506c77f2f7365f2637fb2df77) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed bridge link in transaction bridge opening twice

- [#1551](https://github.com/FuelLabs/fuels-wallet/pull/1551) [`fc87b6f3`](https://github.com/FuelLabs/fuels-wallet/commit/fc87b6f3c6bfcfa506c77f2f7365f2637fb2df77) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed Edit Network screen not displaying correct information.

- Updated dependencies []:
  - @fuel-wallet/connections@0.39.0

## 0.38.0

### Patch Changes

- [#1601](https://github.com/FuelLabs/fuels-wallet/pull/1601) [`67f23764`](https://github.com/FuelLabs/fuels-wallet/commit/67f23764848b7e8ac29cdceebfc84b492b1679c3) Thanks [@pedronauck](https://github.com/pedronauck)! - Fix sign message text area remove horizontal scroll

- [#1602](https://github.com/FuelLabs/fuels-wallet/pull/1602) [`72f57a3f`](https://github.com/FuelLabs/fuels-wallet/commit/72f57a3f97c329f0de65520d5c9f77f085c4f4b6) Thanks [@luizstacio](https://github.com/luizstacio)! - chore: Update fuels sdk to version 0.96.1

- [#1604](https://github.com/FuelLabs/fuels-wallet/pull/1604) [`dde6e3a7`](https://github.com/FuelLabs/fuels-wallet/commit/dde6e3a7c3b307daa01e173d8a861b85dcd16321) Thanks [@luizstacio](https://github.com/luizstacio)! - chore: update connectors and react version to 0.35.1

- Updated dependencies [[`9020920d`](https://github.com/FuelLabs/fuels-wallet/commit/9020920d2b6f2b7402231c074236ba83c05fb827), [`72f57a3f`](https://github.com/FuelLabs/fuels-wallet/commit/72f57a3f97c329f0de65520d5c9f77f085c4f4b6)]:
  - @fuel-wallet/connections@0.38.0

## 0.37.2

### Patch Changes

- Updated dependencies [[`0f14e909`](https://github.com/FuelLabs/fuels-wallet/commit/0f14e9093f6157f10a619703a2d82c28f8dadf96)]:
  - @fuel-wallet/connections@0.37.2

## 0.37.1

### Patch Changes

- [#1592](https://github.com/FuelLabs/fuels-wallet/pull/1592) [`7f562a81`](https://github.com/FuelLabs/fuels-wallet/commit/7f562a81cd28a1550fb992d0ef8def79ef7208b2) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: add support to send NFT in send transaction page

- [#1589](https://github.com/FuelLabs/fuels-wallet/pull/1589) [`a94e9855`](https://github.com/FuelLabs/fuels-wallet/commit/a94e98558f063d7928c10ff5ecef859b6f0f7a21) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: transaction history error on gql request when using basic auth

- [#1578](https://github.com/FuelLabs/fuels-wallet/pull/1578) [`88516812`](https://github.com/FuelLabs/fuels-wallet/commit/8851681231a083e6e08bc7947cf4eb5331cff496) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Add address type validation to send screen

- [#1587](https://github.com/FuelLabs/fuels-wallet/pull/1587) [`3e819dfe`](https://github.com/FuelLabs/fuels-wallet/commit/3e819dfe8826b14250df28fced755d755f3e3cdd) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: break line of signMessage

- [#1593](https://github.com/FuelLabs/fuels-wallet/pull/1593) [`937562ea`](https://github.com/FuelLabs/fuels-wallet/commit/937562ea853a48535e55df2653dc6d4cee9674b3) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: design nits

- [#1592](https://github.com/FuelLabs/fuels-wallet/pull/1592) [`7f562a81`](https://github.com/FuelLabs/fuels-wallet/commit/7f562a81cd28a1550fb992d0ef8def79ef7208b2) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: fix wallet discounting fee from token value when sending tokens

- Updated dependencies []:
  - @fuel-wallet/connections@0.37.1

## 0.37.0

### Minor Changes

- [#1572](https://github.com/FuelLabs/fuels-wallet/pull/1572) [`97185130`](https://github.com/FuelLabs/fuels-wallet/commit/97185130936b9d7efcc19a54213c69401105a67b) Thanks [@helciofranco](https://github.com/helciofranco)! - Reduce transaction history loading time by optimizing the complexity of the page info query.

- [#1571](https://github.com/FuelLabs/fuels-wallet/pull/1571) [`112e002c`](https://github.com/FuelLabs/fuels-wallet/commit/112e002ce6995656346a9a8889bc8800d2a868e1) Thanks [@helciofranco](https://github.com/helciofranco)! - Format tiny, large, and regular amounts, applying 6 decimal places of precision.

### Patch Changes

- [#1570](https://github.com/FuelLabs/fuels-wallet/pull/1570) [`8e42400c`](https://github.com/FuelLabs/fuels-wallet/commit/8e42400c42e90fd1f7a42724fe5e217f5e058316) Thanks [@nelitow](https://github.com/nelitow)! - Improve account name colision verification

- Updated dependencies []:
  - @fuel-wallet/connections@0.37.0

## 0.36.0

### Minor Changes

- [#1569](https://github.com/FuelLabs/fuels-wallet/pull/1569) [`d344c07e`](https://github.com/FuelLabs/fuels-wallet/commit/d344c07ea39425806dcb442f717708d9a8de12a0) Thanks [@helciofranco](https://github.com/helciofranco)! - Add `Tx ID` to the Tx Details Screen

- [#1569](https://github.com/FuelLabs/fuels-wallet/pull/1569) [`d344c07e`](https://github.com/FuelLabs/fuels-wallet/commit/d344c07ea39425806dcb442f717708d9a8de12a0) Thanks [@helciofranco](https://github.com/helciofranco)! - Add `View on Explorer` button besides the Account Address

### Patch Changes

- [#1563](https://github.com/FuelLabs/fuels-wallet/pull/1563) [`41e0465e`](https://github.com/FuelLabs/fuels-wallet/commit/41e0465ecf70fddc8527ba2d7fbc1a4ce23e8938) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed duplicated instance of services on browser session restore

- Updated dependencies []:
  - @fuel-wallet/connections@0.36.0

## 0.35.0

### Minor Changes

- [#1560](https://github.com/FuelLabs/fuels-wallet/pull/1560) [`b2702f7b`](https://github.com/FuelLabs/fuels-wallet/commit/b2702f7bc9186d24dc38c831fa905a1c1a0275c3) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - make wallet return currentAccount even if the wallet account is not selected

- [#1558](https://github.com/FuelLabs/fuels-wallet/pull/1558) [`78a03b69`](https://github.com/FuelLabs/fuels-wallet/commit/78a03b692369d63aa29485dc8119d710902efc11) Thanks [@helciofranco](https://github.com/helciofranco)! - Add pagination to the Transaction History screen.

### Patch Changes

- [#1554](https://github.com/FuelLabs/fuels-wallet/pull/1554) [`2fd6468f`](https://github.com/FuelLabs/fuels-wallet/commit/2fd6468fe66a59aa2d1569d611b3047e543a8208) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Added copy button to asset list

- Updated dependencies []:
  - @fuel-wallet/connections@0.35.0

## 0.34.1

### Patch Changes

- [#1550](https://github.com/FuelLabs/fuels-wallet/pull/1550) [`c38db1ab`](https://github.com/FuelLabs/fuels-wallet/commit/c38db1ab536b587226db90b6b872fd8c1b01c405) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed duplicate instances of ContentScript after extension sleep/wakeup. Closes [#326](https://github.com/FuelLabs/fuel-connectors/issues/326)

- [#1550](https://github.com/FuelLabs/fuels-wallet/pull/1550) [`c38db1ab`](https://github.com/FuelLabs/fuels-wallet/commit/c38db1ab536b587226db90b6b872fd8c1b01c405) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Ensure popup is closed on resolve timeout

- [#1555](https://github.com/FuelLabs/fuels-wallet/pull/1555) [`3defdf83`](https://github.com/FuelLabs/fuels-wallet/commit/3defdf83c97b1a1bed1edf7a932557f69263b64c) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: fix size of query complex

- Updated dependencies [[`c38db1ab`](https://github.com/FuelLabs/fuels-wallet/commit/c38db1ab536b587226db90b6b872fd8c1b01c405)]:
  - @fuel-wallet/connections@0.34.1

## 0.34.0

### Minor Changes

- [#1549](https://github.com/FuelLabs/fuels-wallet/pull/1549) [`c163db48`](https://github.com/FuelLabs/fuels-wallet/commit/c163db487df1c5befe4090a19ccc3eb2e9d18abb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Increase gasLimit by 20% to avoid OutOfGas error

- [#1549](https://github.com/FuelLabs/fuels-wallet/pull/1549) [`c163db48`](https://github.com/FuelLabs/fuels-wallet/commit/c163db487df1c5befe4090a19ccc3eb2e9d18abb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Refactor transaction estimation / customization of fees flow

### Patch Changes

- [#1548](https://github.com/FuelLabs/fuels-wallet/pull/1548) [`6dd69ceb`](https://github.com/FuelLabs/fuels-wallet/commit/6dd69ceb614cc5ce1653f5442afc6ed7b7acbb83) Thanks [@helciofranco](https://github.com/helciofranco)! - Fix asset list scrollable container when there are many assets available.

- [#1543](https://github.com/FuelLabs/fuels-wallet/pull/1543) [`a64d31f5`](https://github.com/FuelLabs/fuels-wallet/commit/a64d31f54beed711d88c118794a3b151eba4791e) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: test version publish of multiple packages

- Updated dependencies []:
  - @fuel-wallet/connections@0.34.0

## 0.33.1

### Patch Changes

- [#1540](https://github.com/FuelLabs/fuels-wallet/pull/1540) [`37d2052c`](https://github.com/FuelLabs/fuels-wallet/commit/37d2052cabe87dfcc5fefd26ec7e74dec7a8c5fc) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Consider blockExplorerUrl and bridgeUrl of network

- Updated dependencies []:
  - @fuel-wallet/connections@0.33.1

## 0.33.0

### Minor Changes

- [#1538](https://github.com/FuelLabs/fuels-wallet/pull/1538) [`7825d266`](https://github.com/FuelLabs/fuels-wallet/commit/7825d266e72a96d59164335f66665ce7b3158bc0) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: add blockExplorerUrl

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.33.0

## 0.32.1

### Patch Changes

- [#1526](https://github.com/FuelLabs/fuels-wallet/pull/1526) [`7e20135d`](https://github.com/FuelLabs/fuels-wallet/commit/7e20135dda34250f7e876d9846a81687bed160fe) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Change wallet auto lock time to 60 minutes

- [#1531](https://github.com/FuelLabs/fuels-wallet/pull/1531) [`048597a5`](https://github.com/FuelLabs/fuels-wallet/commit/048597a512866a036f7ca0f5312ee540622c3cd2) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: watch networkUrl feature flag and add it to wallet

- Updated dependencies []:
  - @fuel-wallet/connections@0.32.1

## 0.32.0

### Minor Changes

- [#1520](https://github.com/FuelLabs/fuels-wallet/pull/1520) [`b549997e`](https://github.com/FuelLabs/fuels-wallet/commit/b549997ee1a17da6a829a4fd95ee2bb6415dbd6a) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Now listed assets are fetched from a verified network

### Patch Changes

- [#1523](https://github.com/FuelLabs/fuels-wallet/pull/1523) [`76dd46dc`](https://github.com/FuelLabs/fuels-wallet/commit/76dd46dc88cd8def52241ce4ae4e057dd62ce63f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: on Approve screen, use the initial transaction as a backup of estimated one

- [#1518](https://github.com/FuelLabs/fuels-wallet/pull/1518) [`9526e9a4`](https://github.com/FuelLabs/fuels-wallet/commit/9526e9a4b9e8cdb8ec7903ad3c2a27e0062ab2c9) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Added missing parameter to destroy window listener on ContentScript when the page/tab is closed

- [#1518](https://github.com/FuelLabs/fuels-wallet/pull/1518) [`9526e9a4`](https://github.com/FuelLabs/fuels-wallet/commit/9526e9a4b9e8cdb8ec7903ad3c2a27e0062ab2c9) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Added port disconnection detection and restart to `VaultCRXConnector`. Fixes wallet setup not finalizing

- Updated dependencies []:
  - @fuel-wallet/connections@0.32.0

## 0.31.2

### Patch Changes

- [#1515](https://github.com/FuelLabs/fuels-wallet/pull/1515) [`92940a4e`](https://github.com/FuelLabs/fuels-wallet/commit/92940a4e709dd867819721110550fc58985cd31f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - remove ignition

- Updated dependencies [[`5f456f12`](https://github.com/FuelLabs/fuels-wallet/commit/5f456f12a3d42b2923382436beacfff79f19b3a1), [`92940a4e`](https://github.com/FuelLabs/fuels-wallet/commit/92940a4e709dd867819721110550fc58985cd31f)]:
  - @fuel-wallet/connections@0.31.2

## 0.31.1

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.31.1

## 0.31.0

### Minor Changes

- [#1508](https://github.com/FuelLabs/fuels-wallet/pull/1508) [`a5b8007f`](https://github.com/FuelLabs/fuels-wallet/commit/a5b8007fe80a9d1b8402e3b30d84e4268abd52d1) Thanks [@luizstacio](https://github.com/luizstacio)! - Add explorer, bridge and faucet url configuration to networks.

- [#1510](https://github.com/FuelLabs/fuels-wallet/pull/1510) [`75db1883`](https://github.com/FuelLabs/fuels-wallet/commit/75db1883b9b8d2f7151e2240d59d0a5e2b0d8a16) Thanks [@LeoCourbassier](https://github.com/LeoCourbassier)! - Added a Copy Button to ErrorHeader on TxContent, and a few stories

### Patch Changes

- [#1509](https://github.com/FuelLabs/fuels-wallet/pull/1509) [`773c5b9d`](https://github.com/FuelLabs/fuels-wallet/commit/773c5b9d6afc97bd21277e718f39a0e9bc104a17) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed e2e flakiness due to the use of wrong connector/VITE_CRX_NAME pair

- [#1506](https://github.com/FuelLabs/fuels-wallet/pull/1506) [`0d135e6e`](https://github.com/FuelLabs/fuels-wallet/commit/0d135e6e116e5708270620759c52655203f7631f) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix selectNetwork issues related to chainId not been indexed on database.

- [#1504](https://github.com/FuelLabs/fuels-wallet/pull/1504) [`67a14d8e`](https://github.com/FuelLabs/fuels-wallet/commit/67a14d8e67efba8ebf2191649970e3546192b05f) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed not being able to add a known token on a different network

- [#1504](https://github.com/FuelLabs/fuels-wallet/pull/1504) [`67a14d8e`](https://github.com/FuelLabs/fuels-wallet/commit/67a14d8e67efba8ebf2191649970e3546192b05f) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed being able to manually create custom assets with duplicate asset ids

- Updated dependencies []:
  - @fuel-wallet/connections@0.31.0

## 0.30.0

### Minor Changes

- [#1492](https://github.com/FuelLabs/fuels-wallet/pull/1492) [`76c88c40`](https://github.com/FuelLabs/fuels-wallet/commit/76c88c40a852f7cae599e41b88709078d8fe4d00) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - refactor assets related code of application

### Patch Changes

- [#1493](https://github.com/FuelLabs/fuels-wallet/pull/1493) [`4bd3f8f7`](https://github.com/FuelLabs/fuels-wallet/commit/4bd3f8f7e1dc0ba120cf23a9fa5de907b2e0186b) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Improve design of alerts in submitted transactions

- [#1492](https://github.com/FuelLabs/fuels-wallet/pull/1492) [`76c88c40`](https://github.com/FuelLabs/fuels-wallet/commit/76c88c40a852f7cae599e41b88709078d8fe4d00) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix bugs when formatting / creating values with zero units (unknown tokens)

- [#1492](https://github.com/FuelLabs/fuels-wallet/pull/1492) [`76c88c40`](https://github.com/FuelLabs/fuels-wallet/commit/76c88c40a852f7cae599e41b88709078d8fe4d00) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - make all unknown tokens / assets use default as zero units

- [#1498](https://github.com/FuelLabs/fuels-wallet/pull/1498) [`698c272c`](https://github.com/FuelLabs/fuels-wallet/commit/698c272c05ffa99a3554af84db72550dfb97879d) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Avoid duplicating instances of injected Content Script

- [#1492](https://github.com/FuelLabs/fuels-wallet/pull/1492) [`76c88c40`](https://github.com/FuelLabs/fuels-wallet/commit/76c88c40a852f7cae599e41b88709078d8fe4d00) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - include hooks and helpers to deal with assets, like `useFuelAsset`, `getAssetFuelCurrentChain`, `getFuelAssetByAssetId`

- [#1492](https://github.com/FuelLabs/fuels-wallet/pull/1492) [`76c88c40`](https://github.com/FuelLabs/fuels-wallet/commit/76c88c40a852f7cae599e41b88709078d8fe4d00) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Send screen: enable sending unknown tokens as well

- [#1492](https://github.com/FuelLabs/fuels-wallet/pull/1492) [`76c88c40`](https://github.com/FuelLabs/fuels-wallet/commit/76c88c40a852f7cae599e41b88709078d8fe4d00) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - upgrade database to remove assetId from primaryKey of assets table

- Updated dependencies [[`698c272c`](https://github.com/FuelLabs/fuels-wallet/commit/698c272c05ffa99a3554af84db72550dfb97879d)]:
  - @fuel-wallet/connections@0.30.0

## 0.29.1

### Patch Changes

- [#1489](https://github.com/FuelLabs/fuels-wallet/pull/1489) [`9f4334cd`](https://github.com/FuelLabs/fuels-wallet/commit/9f4334cd2c8d7f56bc2f101ddd3c052e0d1a4303) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: add db versioning

- Updated dependencies [[`9f4334cd`](https://github.com/FuelLabs/fuels-wallet/commit/9f4334cd2c8d7f56bc2f101ddd3c052e0d1a4303)]:
  - @fuel-wallet/connections@0.29.1

## 0.29.0

### Minor Changes

- [#1479](https://github.com/FuelLabs/fuels-wallet/pull/1479) [`14e63852`](https://github.com/FuelLabs/fuels-wallet/commit/14e63852efc57f2ee02106b784ec9b500f5b9f65) Thanks [@helciofranco](https://github.com/helciofranco)! - Improve how error messages are displayed/parsed during fee estimation.

- [#1479](https://github.com/FuelLabs/fuels-wallet/pull/1479) [`14e63852`](https://github.com/FuelLabs/fuels-wallet/commit/14e63852efc57f2ee02106b784ec9b500f5b9f65) Thanks [@helciofranco](https://github.com/helciofranco)! - Display fees options even when there are tx simulation errors.

### Patch Changes

- [#1481](https://github.com/FuelLabs/fuels-wallet/pull/1481) [`926a64f4`](https://github.com/FuelLabs/fuels-wallet/commit/926a64f4fda92454bf3d772f18ade021f20e58ab) Thanks [@helciofranco](https://github.com/helciofranco)! - Blocks leading zeros in the amount field.

- [#1481](https://github.com/FuelLabs/fuels-wallet/pull/1481) [`926a64f4`](https://github.com/FuelLabs/fuels-wallet/commit/926a64f4fda92454bf3d772f18ade021f20e58ab) Thanks [@helciofranco](https://github.com/helciofranco)! - Blocks leading zeros in the Gas Limit input during the fee customization.

- [#1480](https://github.com/FuelLabs/fuels-wallet/pull/1480) [`65a987b1`](https://github.com/FuelLabs/fuels-wallet/commit/65a987b1f417d9eb0279b4ede26931716db1ec09) Thanks [@helciofranco](https://github.com/helciofranco)! - Improve gas error message by adding number formatting for better readability.

- [#1481](https://github.com/FuelLabs/fuels-wallet/pull/1481) [`926a64f4`](https://github.com/FuelLabs/fuels-wallet/commit/926a64f4fda92454bf3d772f18ade021f20e58ab) Thanks [@helciofranco](https://github.com/helciofranco)! - Blocks leading zeros in the Tip input during the fee customization.

- [#1479](https://github.com/FuelLabs/fuels-wallet/pull/1479) [`14e63852`](https://github.com/FuelLabs/fuels-wallet/commit/14e63852efc57f2ee02106b784ec9b500f5b9f65) Thanks [@helciofranco](https://github.com/helciofranco)! - Allow dApps to pass account owner with `0x` address.

- Updated dependencies []:
  - @fuel-wallet/connections@0.29.0

## 0.28.0

### Minor Changes

- [#1468](https://github.com/FuelLabs/fuels-wallet/pull/1468) [`ce5925c9`](https://github.com/FuelLabs/fuels-wallet/commit/ce5925c97acd82bb0ec11fd8d864f3efd83ab15f) Thanks [@helciofranco](https://github.com/helciofranco)! - Allow users to switch to or create a network through the `selectNetwork` flow, selecting it if it already exists or creating it if not.

### Patch Changes

- [#1469](https://github.com/FuelLabs/fuels-wallet/pull/1469) [`2a626b6b`](https://github.com/FuelLabs/fuels-wallet/commit/2a626b6b58086a18010dbca26e3be4ca781f5673) Thanks [@helciofranco](https://github.com/helciofranco)! - Fix long network URLs breaking layout by enabling word wrapping.

- [#1475](https://github.com/FuelLabs/fuels-wallet/pull/1475) [`ff39a99b`](https://github.com/FuelLabs/fuels-wallet/commit/ff39a99b57637409931adfc7c4d89cb9fa233fc5) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: show feedback when try to unlock with invalid password

- [#1476](https://github.com/FuelLabs/fuels-wallet/pull/1476) [`e555035a`](https://github.com/FuelLabs/fuels-wallet/commit/e555035ab0a4222fd27d9ee4ca34d31ede9d9edf) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: add success feedback when resetting the wallet

- [#1442](https://github.com/FuelLabs/fuels-wallet/pull/1442) [`32abae8c`](https://github.com/FuelLabs/fuels-wallet/commit/32abae8cc4cdd7c5e91db37dd2475c18f2bc5df0) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Refactored Service Worker and Content Scripts to close running processes and listeners correctly. Fixes memory leaks.

- Updated dependencies [[`32abae8c`](https://github.com/FuelLabs/fuels-wallet/commit/32abae8cc4cdd7c5e91db37dd2475c18f2bc5df0)]:
  - @fuel-wallet/connections@0.28.0

## 0.27.4

### Patch Changes

- [#1463](https://github.com/FuelLabs/fuels-wallet/pull/1463) [`4fbc6955`](https://github.com/FuelLabs/fuels-wallet/commit/4fbc69553c2d30a2112bdfa1a2f373c9b8655ec4) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - force providerUrl on signTransactions, instead of using directly from provider

- [#1459](https://github.com/FuelLabs/fuels-wallet/pull/1459) [`00234c0a`](https://github.com/FuelLabs/fuels-wallet/commit/00234c0aecf1255f173bbe4387dd8d08546c55b5) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed extension freezing when validating a specifically malformed network URL

- Updated dependencies []:
  - @fuel-wallet/connections@0.27.4

## 0.27.3

### Patch Changes

- [#1455](https://github.com/FuelLabs/fuels-wallet/pull/1455) [`f386ff86`](https://github.com/FuelLabs/fuels-wallet/commit/f386ff8625f0592017371f88852833da6078162f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Update to `fuels@0.94.4` and `fuel-core@0.35.0`

- Updated dependencies [[`f386ff86`](https://github.com/FuelLabs/fuels-wallet/commit/f386ff8625f0592017371f88852833da6078162f)]:
  - @fuel-wallet/connections@0.27.3

## 0.27.2

### Patch Changes

- [#1443](https://github.com/FuelLabs/fuels-wallet/pull/1443) [`69c2765b`](https://github.com/FuelLabs/fuels-wallet/commit/69c2765b8bc85faa1934832144b2d76fb067e08a) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Create fuel providers on centralized way to support middleware to insert headers with basic auth

- [#1449](https://github.com/FuelLabs/fuels-wallet/pull/1449) [`875c38b6`](https://github.com/FuelLabs/fuels-wallet/commit/875c38b65080926bed0e06a3594865aef239fd0b) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - update to `fuel-core@0.34.0` , `forc@0.63.3` , `fuels@0.94.3`

- Updated dependencies [[`69c2765b`](https://github.com/FuelLabs/fuels-wallet/commit/69c2765b8bc85faa1934832144b2d76fb067e08a), [`875c38b6`](https://github.com/FuelLabs/fuels-wallet/commit/875c38b65080926bed0e06a3594865aef239fd0b)]:
  - @fuel-wallet/connections@0.27.2

## 0.27.1

### Patch Changes

- [#1440](https://github.com/FuelLabs/fuels-wallet/pull/1440) [`dc9b4525`](https://github.com/FuelLabs/fuels-wallet/commit/dc9b4525e4401b5eba7e0b31cd96e1247747a686) Thanks [@arthurgeron](https://github.com/arthurgeron)! - - New "Review Errors" option in Hamburger Menu when new errors are detected.

- [#1440](https://github.com/FuelLabs/fuels-wallet/pull/1440) [`dc9b4525`](https://github.com/FuelLabs/fuels-wallet/commit/dc9b4525e4401b5eba7e0b31cd96e1247747a686) Thanks [@arthurgeron](https://github.com/arthurgeron)! - - Removed Error Floating Button

- [#1437](https://github.com/FuelLabs/fuels-wallet/pull/1437) [`32a2d53a`](https://github.com/FuelLabs/fuels-wallet/commit/32a2d53ab10707e6bcc5943e2c21046ddbab4494) Thanks [@helciofranco](https://github.com/helciofranco)! - Fixes the signup flow by ensuring the default networks being offline no longer prevent users from completing wallet setup.

- [#1438](https://github.com/FuelLabs/fuels-wallet/pull/1438) [`d5c61dea`](https://github.com/FuelLabs/fuels-wallet/commit/d5c61dea3228ad8d2d0109b3a059abacc4e50bfa) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Fix text of error not breaking line on transaction screen

- Updated dependencies []:
  - @fuel-wallet/connections@0.27.1

## 0.27.0

### Minor Changes

- [#1420](https://github.com/FuelLabs/fuels-wallet/pull/1420) [`737652ba`](https://github.com/FuelLabs/fuels-wallet/commit/737652badce501292fad509ebadda751ea8792df) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Refactored Sentry implementation, error handling, and report logic

### Patch Changes

- [#1429](https://github.com/FuelLabs/fuels-wallet/pull/1429) [`3486bee0`](https://github.com/FuelLabs/fuels-wallet/commit/3486bee0cd249939833f00809dc27fe7260e3a1f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Upgrade DB version to include testnet and devnet as initial networks in database

- [#1431](https://github.com/FuelLabs/fuels-wallet/pull/1431) [`c1d3dd6b`](https://github.com/FuelLabs/fuels-wallet/commit/c1d3dd6be885cc3b30a704150c89adc8a1c7e22a) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: run e2e test of Lock CRX isolated and remove from regular flow to increase its speed

- [#1429](https://github.com/FuelLabs/fuels-wallet/pull/1429) [`3486bee0`](https://github.com/FuelLabs/fuels-wallet/commit/3486bee0cd249939833f00809dc27fe7260e3a1f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Include networks Testnet and Devnet by default in network list

- [#1420](https://github.com/FuelLabs/fuels-wallet/pull/1420) [`737652ba`](https://github.com/FuelLabs/fuels-wallet/commit/737652badce501292fad509ebadda751ea8792df) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Include "Error Review" screen allowing the user to review and report screens

- [#1429](https://github.com/FuelLabs/fuels-wallet/pull/1429) [`3486bee0`](https://github.com/FuelLabs/fuels-wallet/commit/3486bee0cd249939833f00809dc27fe7260e3a1f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Improve flow of network URL to wait for click to "Test connection", instead of load automatically

- Updated dependencies [[`737652ba`](https://github.com/FuelLabs/fuels-wallet/commit/737652badce501292fad509ebadda751ea8792df)]:
  - @fuel-wallet/connections@0.27.0

## 0.26.0

### Minor Changes

- [#1427](https://github.com/FuelLabs/fuels-wallet/pull/1427) [`7ba78a86`](https://github.com/FuelLabs/fuels-wallet/commit/7ba78a867f9202c10faac204a00a8efd3360aaf0) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Update to fuel-core@0.33.0 and forc@0.63.1 and fuels@0.94.0

### Patch Changes

- [#1427](https://github.com/FuelLabs/fuels-wallet/pull/1427) [`7ba78a86`](https://github.com/FuelLabs/fuels-wallet/commit/7ba78a867f9202c10faac204a00a8efd3360aaf0) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Add 10% buffer on maxFee to sendTransaction, to avoid crashing on `getTxSummaryFromRequest` missing few units

- [#1427](https://github.com/FuelLabs/fuels-wallet/pull/1427) [`7ba78a86`](https://github.com/FuelLabs/fuels-wallet/commit/7ba78a867f9202c10faac204a00a8efd3360aaf0) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Added `web_accessible_resources` to manifest due to error in extension setup for playwright test

- Updated dependencies [[`7ba78a86`](https://github.com/FuelLabs/fuels-wallet/commit/7ba78a867f9202c10faac204a00a8efd3360aaf0)]:
  - @fuel-wallet/connections@0.26.0

## 0.25.0

### Minor Changes

- [#1277](https://github.com/FuelLabs/fuels-wallet/pull/1277) [`87cc8099`](https://github.com/FuelLabs/fuels-wallet/commit/87cc8099fcbd5d1f470c27848ecd1027d6e155dc) Thanks [@helciofranco](https://github.com/helciofranco)! - feat: add custom network fees, offering options like regular, fast and custom tip when approving a transaction through Dapps.

### Patch Changes

- [#1424](https://github.com/FuelLabs/fuels-wallet/pull/1424) [`abfad2e6`](https://github.com/FuelLabs/fuels-wallet/commit/abfad2e6f134795a62ffb68ef2f7ca7e1ca42ccb) Thanks [@arthurgeron](https://github.com/arthurgeron)! - - Audit check now ignores vulnerabilities with no known patched version
  - Test utils using act methods deprecated in React 18.3
- Updated dependencies []:
  - @fuel-wallet/connections@0.25.0

## 0.24.0

### Minor Changes

- [#1318](https://github.com/FuelLabs/fuels-wallet/pull/1318) [`a715ad6a`](https://github.com/FuelLabs/fuels-wallet/commit/a715ad6a9652e477cd7143493bd5ab3af63dbcfd) Thanks [@helciofranco](https://github.com/helciofranco)! - Add `Gas Limit` input to customize transaction fees when sending a transfer

- [#1405](https://github.com/FuelLabs/fuels-wallet/pull/1405) [`de7771b6`](https://github.com/FuelLabs/fuels-wallet/commit/de7771b6a3520f075bc87d5683e42a0502923400) Thanks [@rodrigobranas](https://github.com/rodrigobranas)! - Add new e2e tests for custom fees in "Send Screen"

### Patch Changes

- Updated dependencies [[`a715ad6a`](https://github.com/FuelLabs/fuels-wallet/commit/a715ad6a9652e477cd7143493bd5ab3af63dbcfd)]:
  - @fuel-wallet/connections@0.24.0

## 0.23.0

### Minor Changes

- [#1403](https://github.com/FuelLabs/fuels-wallet/pull/1403) [`d4f89b17`](https://github.com/FuelLabs/fuels-wallet/commit/d4f89b17b84dcf9f02251787c17048829b74ccdb) Thanks [@rodrigobranas](https://github.com/rodrigobranas)! - re-enabling faucet e2e tests

- [#1402](https://github.com/FuelLabs/fuels-wallet/pull/1402) [`b8b03704`](https://github.com/FuelLabs/fuels-wallet/commit/b8b03704e6ca093ab98831160ff195e50187f6b5) Thanks [@rodrigobranas](https://github.com/rodrigobranas)! - Converted the address from bech32 to b256 on faucet link

### Patch Changes

- [#1319](https://github.com/FuelLabs/fuels-wallet/pull/1319) [`e3bf65aa`](https://github.com/FuelLabs/fuels-wallet/commit/e3bf65aa5a070a0c2b5490d422b70e462090b25b) Thanks [@arthurgeron](https://github.com/arthurgeron)! - - Added aria labels to Recipient Sender and Asset Name on transaction approval screen;

  - Validate all asset names during e2e contract tests on the transaction approval screen

- [#1408](https://github.com/FuelLabs/fuels-wallet/pull/1408) [`24840bfe`](https://github.com/FuelLabs/fuels-wallet/commit/24840bfe38cda3a45b1dc43b4e4f8c8890b3ebaf) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - TransactionList breaking when have a failed transaction

- Updated dependencies []:
  - @fuel-wallet/connections@0.23.0

## 0.22.0

### Minor Changes

- [#1397](https://github.com/FuelLabs/fuels-wallet/pull/1397) [`3966aa92`](https://github.com/FuelLabs/fuels-wallet/commit/3966aa929608520869486043e633a32156d93c19) Thanks [@rodrigobranas](https://github.com/rodrigobranas)! - Improved error handling and including location informations to support better understanding about the causes of erros

- [#1385](https://github.com/FuelLabs/fuels-wallet/pull/1385) [`d49b9efe`](https://github.com/FuelLabs/fuels-wallet/commit/d49b9efe8b3133b67d748cc7a7dc3b0f506555f1) Thanks [@rodrigobranas](https://github.com/rodrigobranas)! - Support for Bech32 addresses has been removed and replaced with b256 (hex) addresses throughout the wallet screen components. All addresses, both existing and new, will now be displayed in the b256 format.

  While Bech32 addresses can still be used on the send screen, they will be automatically converted and processed as b256 internally. QR codes on the receive screen will now encode addresses in the b256 format.

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.22.0

## 0.21.3

### Patch Changes

- [#1361](https://github.com/FuelLabs/fuels-wallet/pull/1361) [`d4e39790`](https://github.com/FuelLabs/fuels-wallet/commit/d4e397902e7bcc09e2b1c7a8f20087a538efbedf) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - update fuel-connectors to 0.5.0

- [#1361](https://github.com/FuelLabs/fuels-wallet/pull/1361) [`d4e39790`](https://github.com/FuelLabs/fuels-wallet/commit/d4e397902e7bcc09e2b1c7a8f20087a538efbedf) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - update fuels to get fix from contract operation

- Updated dependencies [[`d4e39790`](https://github.com/FuelLabs/fuels-wallet/commit/d4e397902e7bcc09e2b1c7a8f20087a538efbedf), [`d4e39790`](https://github.com/FuelLabs/fuels-wallet/commit/d4e397902e7bcc09e2b1c7a8f20087a538efbedf)]:
  - @fuel-wallet/connections@0.21.3

## 0.21.2

### Patch Changes

- [#1349](https://github.com/FuelLabs/fuels-wallet/pull/1349) [`adfd3523`](https://github.com/FuelLabs/fuels-wallet/commit/adfd3523a6415ce9bc1825308e584fe54ad0c333) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Update tests to use new @fuels/react 0.21.0

- Updated dependencies []:
  - @fuel-wallet/connections@0.21.2

## 0.21.1

### Patch Changes

- [#1340](https://github.com/FuelLabs/fuels-wallet/pull/1340) [`7c2ad248`](https://github.com/FuelLabs/fuels-wallet/commit/7c2ad248cf65060710e1b540b73f5f6c1cdb5c05) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Fix balances not showing for some accounts that have many assets in balance

- Updated dependencies []:
  - @fuel-wallet/connections@0.21.1

## 0.21.0

### Minor Changes

- [#1328](https://github.com/FuelLabs/fuels-wallet/pull/1328) [`6e5330e2`](https://github.com/FuelLabs/fuels-wallet/commit/6e5330e2067cb5f8831d7c6c04fac1421f61d717) Thanks [@helciofranco](https://github.com/helciofranco)! - Rename network to `Fuel Sepolia Testnet`

### Patch Changes

- [#1332](https://github.com/FuelLabs/fuels-wallet/pull/1332) [`39cf9dfe`](https://github.com/FuelLabs/fuels-wallet/commit/39cf9dfe5369da37178d935830c600638e130e0e) Thanks [@arthurgeron](https://github.com/arthurgeron)! - - If a connection can't be made to IndexedDB (usually when "Application Data" gets cleared), instead of resetting the extension it'll attempt a reload for good measure
  - IndexedDB + extension Reset only triggers if: An IndexedDB restart event is triggered, the DB can be accessed, and has no vaults or accounts data (corrupted or cleared)
  - The flag used to show the Welcome Screen after a reset no longer depends on React's Scope to be set
- Updated dependencies [[`6e5330e2`](https://github.com/FuelLabs/fuels-wallet/commit/6e5330e2067cb5f8831d7c6c04fac1421f61d717)]:
  - @fuel-wallet/connections@0.21.0

## 0.20.0

### Minor Changes

- [#1317](https://github.com/FuelLabs/fuels-wallet/pull/1317) [`f1dab207`](https://github.com/FuelLabs/fuels-wallet/commit/f1dab20703785086e81d39c3cef140c54956b29f) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixes bug where wrong Asset Id is shown for other tokens (e.g. ETH)
  Updated Fuels package to tag pr-2395
  Updated NPM Packs dependencies packages (e.g. @fuels/react, @fuels/ts-config) to new minor 0.20.0

### Patch Changes

- [#1313](https://github.com/FuelLabs/fuels-wallet/pull/1313) [`b5766321`](https://github.com/FuelLabs/fuels-wallet/commit/b5766321dbc2a5e5f17f05e0cb9a9f697f137a23) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Fix error not showing on Dapp Approve transaction

- [#1313](https://github.com/FuelLabs/fuels-wallet/pull/1313) [`b5766321`](https://github.com/FuelLabs/fuels-wallet/commit/b5766321dbc2a5e5f17f05e0cb9a9f697f137a23) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Re-add block explorer link to transaction header

- [#1279](https://github.com/FuelLabs/fuels-wallet/pull/1279) [`9ffddf70`](https://github.com/FuelLabs/fuels-wallet/commit/9ffddf70ad4a1ac51f97e03dabc0d96dc97721e0) Thanks [@arthurgeron](https://github.com/arthurgeron)! - vault crash on export seed auth fail

- [#1280](https://github.com/FuelLabs/fuels-wallet/pull/1280) [`6e94172c`](https://github.com/FuelLabs/fuels-wallet/commit/6e94172cb75ff1c4e0055047996ce8f8d36fa894) Thanks [@arthurgeron](https://github.com/arthurgeron)! - vault client not propagating lock unlock events from server

- [#1290](https://github.com/FuelLabs/fuels-wallet/pull/1290) [`57f87f84`](https://github.com/FuelLabs/fuels-wallet/commit/57f87f848d7893464f1af68043ff2391c43f5d70) Thanks [@arthurgeron](https://github.com/arthurgeron)! - - Re-enabled E2E contract tests
  - Fixed biome trying to validate files generated by playwright test runs
  - Fixed Playwright tests starting up before CRX files are available, now runs `build` beforehand.
  - Fixed CRX dev server reloading during playwright tests, causing instabilities
  - Fixed NODE_ENV being set to default (production) on local E2E tests, leading to the wrong version (i.e. production) being installed
  - Fixed bug where only the first test file in a suite run would use the local CRX build, it'd then download and use a production build of the Wallet for the rest
- Updated dependencies [[`f1dab207`](https://github.com/FuelLabs/fuels-wallet/commit/f1dab20703785086e81d39c3cef140c54956b29f)]:
  - @fuel-wallet/connections@0.20.0

## 0.19.0

### Minor Changes

- [#1310](https://github.com/FuelLabs/fuels-wallet/pull/1310) [`00df2708`](https://github.com/FuelLabs/fuels-wallet/commit/00df27083e42fc6633311faff1f665ccbab26747) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Auto-update network to testnet (Ignition)

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/connections@0.19.0

## 0.18.1

### Patch Changes

- [#1286](https://github.com/FuelLabs/fuels-wallet/pull/1286) [`a6e3d75a`](https://github.com/FuelLabs/fuels-wallet/commit/a6e3d75af2ab2ade059e99f65cef5317378019fa) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: Auto-upgrade to devnet network

- Updated dependencies []:
  - @fuel-wallet/connections@0.18.1

## 0.18.0

### Minor Changes

- [#1240](https://github.com/FuelLabs/fuels-wallet/pull/1240) [`b4f52e09`](https://github.com/FuelLabs/fuels-wallet/commit/b4f52e09af0952600ddcdf818632d8328d8fac8f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: update wallet to the latest fuel core (0.26.0)

- [#1240](https://github.com/FuelLabs/fuels-wallet/pull/1240) [`b4f52e09`](https://github.com/FuelLabs/fuels-wallet/commit/b4f52e09af0952600ddcdf818632d8328d8fac8f) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: add custom network fees, offering options like regular, fast and custom tip.

### Patch Changes

- Updated dependencies [[`b4f52e09`](https://github.com/FuelLabs/fuels-wallet/commit/b4f52e09af0952600ddcdf818632d8328d8fac8f)]:
  - @fuel-wallet/connections@0.18.0

## 0.17.0

### Minor Changes

- [#1273](https://github.com/FuelLabs/fuels-wallet/pull/1273) [`706aeb34`](https://github.com/FuelLabs/fuels-wallet/commit/706aeb3465572613893a444b6cc9db3e82440471) Thanks [@helciofranco](https://github.com/helciofranco)! - feat: remove reCAPTCHA dependencies

### Patch Changes

- [#1276](https://github.com/FuelLabs/fuels-wallet/pull/1276) [`a796df4f`](https://github.com/FuelLabs/fuels-wallet/commit/a796df4f5c76f69ebd5c22173d4b3513a44d7734) Thanks [@arthurgeron](https://github.com/arthurgeron)! - restore DB connection on close, removed interval

- Updated dependencies []:
  - @fuel-wallet/connections@0.17.0

## 0.16.6

### Patch Changes

- [#1270](https://github.com/FuelLabs/fuels-wallet/pull/1270) [`27520126`](https://github.com/FuelLabs/fuels-wallet/commit/27520126e252a28272d80b51f6eff879049149ae) Thanks [@arthurgeron](https://github.com/arthurgeron)! - fix: database not recovering from error/closed state

- Updated dependencies []:
  - @fuel-wallet/connections@0.16.6

## 0.16.5

### Patch Changes

- [#1255](https://github.com/FuelLabs/fuels-wallet/pull/1255) [`4b7d4bd3`](https://github.com/FuelLabs/fuels-wallet/commit/4b7d4bd398448259a8eeb21bf7268df92891ad39) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: auto-update in background to wait for update to be downloaded

- Updated dependencies []:
  - @fuel-wallet/connections@0.16.5

## 0.16.4

### Patch Changes

- Updated dependencies [[`32ee2272`](https://github.com/FuelLabs/fuels-wallet/commit/32ee227254b1491a7ec8fc532f10517367f78013)]:
  - @fuel-wallet/connections@0.16.4

## 0.16.3

### Patch Changes

- [#1230](https://github.com/FuelLabs/fuels-wallet/pull/1230) [`21a7d80f`](https://github.com/FuelLabs/fuels-wallet/commit/21a7d80f5fdf13fdbced8931f9a74d1596572b57) Thanks [@arthurgeron](https://github.com/arthurgeron)! - fixes service worker services not restarting communication protocol when DB closes or blocks

- [#1195](https://github.com/FuelLabs/fuels-wallet/pull/1195) [`4fbc8e78`](https://github.com/FuelLabs/fuels-wallet/commit/4fbc8e78ad7609ca0cf5902e8ac05b858a430042) Thanks [@helciofranco](https://github.com/helciofranco)! - fix: disables auto-complete for more input fields (sending transactions, adding asset and changing password).

- [#1231](https://github.com/FuelLabs/fuels-wallet/pull/1231) [`0ff8cff1`](https://github.com/FuelLabs/fuels-wallet/commit/0ff8cff1bdf084e286a2c1516577663d725eaab8) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixed flaky playwright e2e tests

- [#1223](https://github.com/FuelLabs/fuels-wallet/pull/1223) [`5c0cdbf0`](https://github.com/FuelLabs/fuels-wallet/commit/5c0cdbf0df2d293e248107b9d9d0404b412db73f) Thanks [@arthurgeron](https://github.com/arthurgeron)! - fix: names labels not center justified

- [#1243](https://github.com/FuelLabs/fuels-wallet/pull/1243) [`06e2bf1a`](https://github.com/FuelLabs/fuels-wallet/commit/06e2bf1a3ca6f5b5780794dd4b6ce71a9648c186) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: add auto-update wallet in the background

- Updated dependencies [[`4fbc8e78`](https://github.com/FuelLabs/fuels-wallet/commit/4fbc8e78ad7609ca0cf5902e8ac05b858a430042)]:
  - @fuel-wallet/connections@0.16.3

## 0.16.2

### Patch Changes

- [#1113](https://github.com/FuelLabs/fuels-wallet/pull/1113) [`3c5d91d`](https://github.com/FuelLabs/fuels-wallet/commit/3c5d91d04262c492253fc3c06388a0d155e54861) Thanks [@helciofranco](https://github.com/helciofranco)! - chore: update ts-sdk and fuel-ui packages

- [#1198](https://github.com/FuelLabs/fuels-wallet/pull/1198) [`7fac95e`](https://github.com/FuelLabs/fuels-wallet/commit/7fac95e0417bfa675d62538e010541878ea55120) Thanks [@fuel-service-user](https://github.com/fuel-service-user)! - ci: update to tag latest

- [#1218](https://github.com/FuelLabs/fuels-wallet/pull/1218) [`616f091`](https://github.com/FuelLabs/fuels-wallet/commit/616f091c225420e04a3d96a1a80312e5578e48d7) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Fixes Approve Transaction screen staying in a partially loading state after approving a transaction

- [#1196](https://github.com/FuelLabs/fuels-wallet/pull/1196) [`1427f2b`](https://github.com/FuelLabs/fuels-wallet/commit/1427f2b615c25cc5b50182ee261ea1bef6b96702) Thanks [@helciofranco](https://github.com/helciofranco)! - fix: transaction id available on transaction approved page, it was taking the user to a broken page (undefined id).

- [#1170](https://github.com/FuelLabs/fuels-wallet/pull/1170) [`aa684b3`](https://github.com/FuelLabs/fuels-wallet/commit/aa684b3d965400f4c0c769840bb70559c9751ee6) Thanks [@fuel-service-user](https://github.com/fuel-service-user)! - ci: update to tag latest

- [#1217](https://github.com/FuelLabs/fuels-wallet/pull/1217) [`8f94aee`](https://github.com/FuelLabs/fuels-wallet/commit/8f94aee7b105fa426655689cb6c8761a09ac23ed) Thanks [@arthurgeron](https://github.com/arthurgeron)! - Prevent the Change Password dialog from allowing the new password to be the same as the current password #1203

- [#1137](https://github.com/FuelLabs/fuels-wallet/pull/1137) [`a0e5cbf`](https://github.com/FuelLabs/fuels-wallet/commit/a0e5cbfbcf5eed61f7a2e2c9871b7e02f0c281b2) Thanks [@helciofranco](https://github.com/helciofranco)! - ci: replace prettier and eslint with biomejs (dev)

- [#1197](https://github.com/FuelLabs/fuels-wallet/pull/1197) [`97a8a3c`](https://github.com/FuelLabs/fuels-wallet/commit/97a8a3c039f105ec41c8d53185e6729eecb38371) Thanks [@helciofranco](https://github.com/helciofranco)! - - Display the full app URL when it's big (instead of truncating it).

  - Sync the information displayed in the connected app `list` and `edit` screens.
  - Improve how the URL are displayed, focusing on the `hostname` mostly.
  - Display only the first two initials on the Avatar when the page has a long title (2+ words).

- [#1186](https://github.com/FuelLabs/fuels-wallet/pull/1186) [`45f6571`](https://github.com/FuelLabs/fuels-wallet/commit/45f6571760476f516061f03621a48c39516143d0) Thanks [@helciofranco](https://github.com/helciofranco)! - chore: replaces a warning icon (orange) with a info icon (gray) from the connection list screen.

- [#1210](https://github.com/FuelLabs/fuels-wallet/pull/1210) [`0fa1abc`](https://github.com/FuelLabs/fuels-wallet/commit/0fa1abc02712109879cdc27e2eca6fb877393399) Thanks [@fuel-service-user](https://github.com/fuel-service-user)! - ci: update to tag latest

- [#1141](https://github.com/FuelLabs/fuels-wallet/pull/1141) [`96faa7f`](https://github.com/FuelLabs/fuels-wallet/commit/96faa7f0f6d6d7fea6ab0b26495dc32f5a86b4b8) Thanks [@helciofranco](https://github.com/helciofranco)! - feat: bump SDK to latest version

- [#1188](https://github.com/FuelLabs/fuels-wallet/pull/1188) [`d51591e`](https://github.com/FuelLabs/fuels-wallet/commit/d51591e13a7b84703e7ba124c6ba9e01194f3755) Thanks [@helciofranco](https://github.com/helciofranco)! - Previously, `Wallet Manager` was failing to clear properly when `db.clear();` is called.

  This led to wrong account addresses generation, as updates to the `IndexedDB` didn't reflect in the Wallet Manager's internal state, particularly the `#vaults` property.

  To resolve this issue, I implemented a manual call to `removeVault` during logout.

  This ensures that each new wallet generated starts from scratch, free from interference by any previous mnemonic vault.

- [#1150](https://github.com/FuelLabs/fuels-wallet/pull/1150) [`c0d8def`](https://github.com/FuelLabs/fuels-wallet/commit/c0d8deff8a3241444baef5e6b3a01e02073fe7ae) Thanks [@helciofranco](https://github.com/helciofranco)! - ci: enable biomejs rules (as it was with eslint and prettier)

- [#1182](https://github.com/FuelLabs/fuels-wallet/pull/1182) [`ddb2440`](https://github.com/FuelLabs/fuels-wallet/commit/ddb2440258fb7ba115e139ee61ead9f3e5284352) Thanks [@helciofranco](https://github.com/helciofranco)! - fix: disable autocomplete from the private key input.

- Updated dependencies [[`3c5d91d`](https://github.com/FuelLabs/fuels-wallet/commit/3c5d91d04262c492253fc3c06388a0d155e54861), [`aa684b3`](https://github.com/FuelLabs/fuels-wallet/commit/aa684b3d965400f4c0c769840bb70559c9751ee6), [`a0e5cbf`](https://github.com/FuelLabs/fuels-wallet/commit/a0e5cbfbcf5eed61f7a2e2c9871b7e02f0c281b2), [`ec58815`](https://github.com/FuelLabs/fuels-wallet/commit/ec588156afaad39f41886d96ebfbb17653216482), [`0fa1abc`](https://github.com/FuelLabs/fuels-wallet/commit/0fa1abc02712109879cdc27e2eca6fb877393399), [`96faa7f`](https://github.com/FuelLabs/fuels-wallet/commit/96faa7f0f6d6d7fea6ab0b26495dc32f5a86b4b8), [`c0d8def`](https://github.com/FuelLabs/fuels-wallet/commit/c0d8deff8a3241444baef5e6b3a01e02073fe7ae)]:
  - @fuel-wallet/connections@0.16.2

## 0.16.1

### Patch Changes

- [#1123](https://github.com/FuelLabs/fuels-wallet/pull/1123) [`e18231a`](https://github.com/FuelLabs/fuels-wallet/commit/e18231abf779d11e468ecf57b5805bc646609bfe) Thanks [@bethatguyad](https://github.com/bethatguyad)! - perf: eliminating asset avatar flashing

- Updated dependencies []:
  - @fuel-wallet/connections@0.16.1
  - @fuel-wallet/sdk@0.16.1
  - @fuel-wallet/types@0.16.1

## 0.16.0

### Minor Changes

- [#1099](https://github.com/FuelLabs/fuels-wallet/pull/1099) [`82fba09`](https://github.com/FuelLabs/fuels-wallet/commit/82fba093fc298eebcbddb4b17703d3fa488279a5) Thanks [@helciofranco](https://github.com/helciofranco)! - Automatically identify seed phrase length and update the selected format to fit.

### Patch Changes

- [#1081](https://github.com/FuelLabs/fuels-wallet/pull/1081) [`15358f5`](https://github.com/FuelLabs/fuels-wallet/commit/15358f509596d823f201a2bfd3721d4e26fc52cc) Thanks [@matt-user](https://github.com/matt-user)! - Use the packages migrated to fuels npm packs

- [#1118](https://github.com/FuelLabs/fuels-wallet/pull/1118) [`6585923`](https://github.com/FuelLabs/fuels-wallet/commit/65859237475addf90cc60b1b75567a3692271c7e) Thanks [@helciofranco](https://github.com/helciofranco)! - truncates long account name correctly

- Updated dependencies []:
  - @fuel-wallet/connections@0.16.0
  - @fuel-wallet/sdk@0.16.0
  - @fuel-wallet/types@0.16.0

## 0.15.2

### Patch Changes

- [#1077](https://github.com/FuelLabs/fuels-wallet/pull/1077) [`0531ab8`](https://github.com/FuelLabs/fuels-wallet/commit/0531ab82009715db695628522958e9751bf3b134) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: add new explorer link for default network

- [#1074](https://github.com/FuelLabs/fuels-wallet/pull/1074) [`cbd64ae`](https://github.com/FuelLabs/fuels-wallet/commit/cbd64ae5b433ee7964e934a016765db5d7756196) Thanks [@matt-user](https://github.com/matt-user)! - Update the fuels dependency to 0.73.0

- Updated dependencies [[`cbd64ae`](https://github.com/FuelLabs/fuels-wallet/commit/cbd64ae5b433ee7964e934a016765db5d7756196)]:
  - @fuel-wallet/connections@0.15.2
  - @fuel-wallet/types@0.15.2
  - @fuel-wallet/sdk@0.15.2

## 0.15.1

### Patch Changes

- [#1062](https://github.com/FuelLabs/fuels-wallet/pull/1062) [`b81704c`](https://github.com/FuelLabs/fuels-wallet/commit/b81704c6b2175444c4b4a815a6b5cd7618fcb139) Thanks [@arboleya](https://github.com/arboleya)! - chore: update fuels-ts to rc/salamander

- [#1063](https://github.com/FuelLabs/fuels-wallet/pull/1063) [`bdfb2fa`](https://github.com/FuelLabs/fuels-wallet/commit/bdfb2fa6094e49372109170ea8c60cef2ad2b2fa) Thanks [@matt-user](https://github.com/matt-user)! - Add an error message for a failed simulated tx

- Updated dependencies [[`b81704c`](https://github.com/FuelLabs/fuels-wallet/commit/b81704c6b2175444c4b4a815a6b5cd7618fcb139)]:
  - @fuel-wallet/types@0.15.1
  - @fuel-wallet/sdk@0.15.1
  - @fuel-wallet/connections@0.15.1

## 0.15.0

### Minor Changes

- [#1032](https://github.com/FuelLabs/fuels-wallet/pull/1032) [`fdfa7d7`](https://github.com/FuelLabs/fuels-wallet/commit/fdfa7d7c74608071c41b1a36a44d42a49c13ee97) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: update sdk for the new connectors standard.

- [#1032](https://github.com/FuelLabs/fuels-wallet/pull/1032) [`fdfa7d7`](https://github.com/FuelLabs/fuels-wallet/commit/fdfa7d7c74608071c41b1a36a44d42a49c13ee97) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: remove fuel-ui from connectors ui and update to the new connectors api.

### Patch Changes

- Updated dependencies [[`fdfa7d7`](https://github.com/FuelLabs/fuels-wallet/commit/fdfa7d7c74608071c41b1a36a44d42a49c13ee97), [`fdfa7d7`](https://github.com/FuelLabs/fuels-wallet/commit/fdfa7d7c74608071c41b1a36a44d42a49c13ee97), [`fdfa7d7`](https://github.com/FuelLabs/fuels-wallet/commit/fdfa7d7c74608071c41b1a36a44d42a49c13ee97)]:
  - @fuel-wallet/sdk@0.15.0
  - @fuel-wallet/connections@0.15.0
  - @fuel-wallet/types@0.15.0

## 0.14.3

### Patch Changes

- [#1051](https://github.com/FuelLabs/fuels-wallet/pull/1051) [`f8b1af1`](https://github.com/FuelLabs/fuels-wallet/commit/f8b1af1ee15380e181fd052b7b0f685503ca7143) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: avoid dynamic dom manipulation by translators

- [#1054](https://github.com/FuelLabs/fuels-wallet/pull/1054) [`3cc184d`](https://github.com/FuelLabs/fuels-wallet/commit/3cc184d338f91af3ea2e9b99365b453010886e5e) Thanks [@matt-user](https://github.com/matt-user)! - refactor fuel assets to use npm assets package

- [#1056](https://github.com/FuelLabs/fuels-wallet/pull/1056) [`5ddd586`](https://github.com/FuelLabs/fuels-wallet/commit/5ddd5863403c4169221dd6fa942b89f29f29c81d) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: auto upgrade database

- Updated dependencies []:
  - @fuel-wallet/sdk@0.14.3
  - @fuel-wallet/types@0.14.3

## 0.14.2

### Patch Changes

- [#1045](https://github.com/FuelLabs/fuels-wallet/pull/1045) [`f5d512e`](https://github.com/FuelLabs/fuels-wallet/commit/f5d512ee50fa774465ffe335b074b9c556ee1121) Thanks [@matt-user](https://github.com/matt-user)! - Check supported network version when adding network

- [#1043](https://github.com/FuelLabs/fuels-wallet/pull/1043) [`1bf46d6`](https://github.com/FuelLabs/fuels-wallet/commit/1bf46d63ec2ffa3d571a1bc0350955ca2b54f645) Thanks [@matt-user](https://github.com/matt-user)! - Throw an error when asset name is undefined

- [#1048](https://github.com/FuelLabs/fuels-wallet/pull/1048) [`f010e4e`](https://github.com/FuelLabs/fuels-wallet/commit/f010e4ec21c32120cc464d27b31d3eb6b044754e) Thanks [@luizstacio](https://github.com/luizstacio)! - Update fuel-ui pacakge

- Updated dependencies []:
  - @fuel-wallet/sdk@0.14.2
  - @fuel-wallet/types@0.14.2

## 0.14.1

### Patch Changes

- [#1041](https://github.com/FuelLabs/fuels-wallet/pull/1041) [`4c222bf`](https://github.com/FuelLabs/fuels-wallet/commit/4c222bf16b4626a8ec11cc14bce6a19d8649cbd4) Thanks [@luizstacio](https://github.com/luizstacio)! - Update fuels to version 0.71.1

- Updated dependencies [[`4c222bf`](https://github.com/FuelLabs/fuels-wallet/commit/4c222bf16b4626a8ec11cc14bce6a19d8649cbd4)]:
  - @fuel-wallet/types@0.14.1
  - @fuel-wallet/sdk@0.14.1

## 0.14.0

### Minor Changes

- [#990](https://github.com/FuelLabs/fuels-wallet/pull/990) [`9458253`](https://github.com/FuelLabs/fuels-wallet/commit/94582534fb7303d88ef2523c54ae3d336ab693a8) Thanks [@luizstacio](https://github.com/luizstacio)! - Update wallet to beta-5

- [#996](https://github.com/FuelLabs/fuels-wallet/pull/996) [`91dc3b9`](https://github.com/FuelLabs/fuels-wallet/commit/91dc3b96b4dac04a832e1ae8fb55fda641fb6803) Thanks [@richardgreg](https://github.com/richardgreg)! - Changed the text for "Add from private key" to "Import from private key."

### Patch Changes

- [#1034](https://github.com/FuelLabs/fuels-wallet/pull/1034) [`020dc09`](https://github.com/FuelLabs/fuels-wallet/commit/020dc09150dbc67b3b8274365162edf29542082d) Thanks [@luizstacio](https://github.com/luizstacio)! - Clean assets from database when reseting wallet

- Updated dependencies [[`9458253`](https://github.com/FuelLabs/fuels-wallet/commit/94582534fb7303d88ef2523c54ae3d336ab693a8)]:
  - @fuel-wallet/types@0.14.0
  - @fuel-wallet/sdk@0.14.0

## 0.13.11

### Patch Changes

- [#997](https://github.com/FuelLabs/fuels-wallet/pull/997) [`85dab93`](https://github.com/FuelLabs/fuels-wallet/commit/85dab9376698bf65ab466647f7d933be64629427) Thanks [@matt-user](https://github.com/matt-user)! - Show all message info on sign message scree

- Updated dependencies []:
  - @fuel-wallet/sdk@0.13.11
  - @fuel-wallet/types@0.13.11

## 0.13.10

### Patch Changes

- [#978](https://github.com/FuelLabs/fuels-wallet/pull/978) [`1f34e67`](https://github.com/FuelLabs/fuels-wallet/commit/1f34e67b36ef94a8164f6cabfea143ac4d92f197) Thanks [@luizstacio](https://github.com/luizstacio)! - chore: fix icons on fuel wallet development attachment

- Updated dependencies [[`1f34e67`](https://github.com/FuelLabs/fuels-wallet/commit/1f34e67b36ef94a8164f6cabfea143ac4d92f197)]:
  - @fuel-wallet/sdk@0.13.10
  - @fuel-wallet/types@0.13.10

## 0.13.9

### Patch Changes

- [#976](https://github.com/FuelLabs/fuels-wallet/pull/976) [`217f04d`](https://github.com/FuelLabs/fuels-wallet/commit/217f04dc918c547b9922a7403a12f5fb4b59f74f) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: attach development wallet on release tags

- Updated dependencies [[`217f04d`](https://github.com/FuelLabs/fuels-wallet/commit/217f04dc918c547b9922a7403a12f5fb4b59f74f)]:
  - @fuel-wallet/sdk@0.13.9
  - @fuel-wallet/types@0.13.9

## 0.13.8

### Patch Changes

- [#974](https://github.com/FuelLabs/fuels-wallet/pull/974) [`f24632a`](https://github.com/FuelLabs/fuels-wallet/commit/f24632aefe4496beb3da69df2d769b4fbdfe7c6f) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: update xstate-react to improve wallet render performance

- [#973](https://github.com/FuelLabs/fuels-wallet/pull/973) [`208b955`](https://github.com/FuelLabs/fuels-wallet/commit/208b95563a9bfb4cd6700ee6abc315d82f5fc3e5) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: update fuels sdk to version 0.67.0

- Updated dependencies [[`208b955`](https://github.com/FuelLabs/fuels-wallet/commit/208b95563a9bfb4cd6700ee6abc315d82f5fc3e5)]:
  - @fuel-wallet/types@0.13.8
  - @fuel-wallet/sdk@0.13.8

## 0.13.7

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/sdk@0.13.7
  - @fuel-wallet/types@0.13.7

## 0.13.6

### Patch Changes

- [#940](https://github.com/FuelLabs/fuels-wallet/pull/940) [`bb05d1d`](https://github.com/FuelLabs/fuels-wallet/commit/bb05d1daefbb50d371bc56b7c7fedc458169ae5a) Thanks [@matt-user](https://github.com/matt-user)! - fix: showing assets with amount 0

- Updated dependencies [[`c2baa3c`](https://github.com/FuelLabs/fuels-wallet/commit/c2baa3c5a4bc5212bce5275390dd71c111aa83c5)]:
  - @fuel-wallet/types@0.13.6
  - @fuel-wallet/sdk@0.13.6

## 0.13.5

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/sdk@0.13.5
  - @fuel-wallet/types@0.13.5

## 0.13.4

### Patch Changes

- [#939](https://github.com/FuelLabs/fuels-wallet/pull/939) [`9939298`](https://github.com/FuelLabs/fuels-wallet/commit/9939298ba935ef30f79e1f47405451cfa34ff4b6) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: password input showing incorrect error feedback

- [#923](https://github.com/FuelLabs/fuels-wallet/pull/923) [`f683bae`](https://github.com/FuelLabs/fuels-wallet/commit/f683baeb6efbcc75561ac53c9c0d9d05f3bbae29) Thanks [@matt-user](https://github.com/matt-user)! - chore: bump fuels version

- [#939](https://github.com/FuelLabs/fuels-wallet/pull/939) [`9939298`](https://github.com/FuelLabs/fuels-wallet/commit/9939298ba935ef30f79e1f47405451cfa34ff4b6) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: upgrade fuel-core

- Updated dependencies [[`f683bae`](https://github.com/FuelLabs/fuels-wallet/commit/f683baeb6efbcc75561ac53c9c0d9d05f3bbae29)]:
  - @fuel-wallet/types@0.13.4
  - @fuel-wallet/sdk@0.13.4

## 0.13.3

### Patch Changes

- [#920](https://github.com/FuelLabs/fuels-wallet/pull/920) [`7286df2`](https://github.com/FuelLabs/fuels-wallet/commit/7286df278f27c9bcbddd5c91d39c9e8ed1c272c6) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: add object-src for win7 compatibility.

- Updated dependencies [[`7ef4fac`](https://github.com/FuelLabs/fuels-wallet/commit/7ef4facf3e61c409ad5e7b794700f90c62cbf865)]:
  - @fuel-wallet/sdk@0.13.3
  - @fuel-wallet/types@0.13.3

## 0.13.2

### Patch Changes

- Updated dependencies []:
  - @fuel-wallet/sdk@0.13.2
  - @fuel-wallet/types@0.13.2

## 0.13.1

### Patch Changes

- [#889](https://github.com/FuelLabs/fuels-wallet/pull/889) [`1932a10`](https://github.com/FuelLabs/fuels-wallet/commit/1932a10daca83c7cbdec2d7d66bd398c63732a18) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: transaction fee calculation

- [#900](https://github.com/FuelLabs/fuels-wallet/pull/900) [`f0e8060`](https://github.com/FuelLabs/fuels-wallet/commit/f0e806096da4aa9a7fff36accfb017e825634e60) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: remove asset select amount

- [#894](https://github.com/FuelLabs/fuels-wallet/pull/894) [`91d71f5`](https://github.com/FuelLabs/fuels-wallet/commit/91d71f581514f93bc5c5dc19425e5654f1dc7450) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: add decimal size for custom assets

- [#886](https://github.com/FuelLabs/fuels-wallet/pull/886) [`9e3c5f2`](https://github.com/FuelLabs/fuels-wallet/commit/9e3c5f2998a715de17d6c2e7e22cba52b8c2da1a) Thanks [@matt-user](https://github.com/matt-user)! - fix: mint transaction screen

- [#895](https://github.com/FuelLabs/fuels-wallet/pull/895) [`f4b07b7`](https://github.com/FuelLabs/fuels-wallet/commit/f4b07b7f67f162d283ac5d782680e4afa90f9bd5) Thanks [@luizstacio](https://github.com/luizstacio)! - fix: permissions popup background color

- Updated dependencies [[`09fa482`](https://github.com/FuelLabs/fuels-wallet/commit/09fa4824384d5fdd33df3a762462bab228fa13b5), [`91d71f5`](https://github.com/FuelLabs/fuels-wallet/commit/91d71f581514f93bc5c5dc19425e5654f1dc7450)]:
  - @fuel-wallet/types@0.13.1
  - @fuel-wallet/sdk@0.13.1

## 0.13.0

### Minor Changes

- [#866](https://github.com/FuelLabs/fuels-wallet/pull/866) [`86b72b9`](https://github.com/FuelLabs/fuels-wallet/commit/86b72b98fbe8441d6327f7283bf27b6603664821) Thanks [@luizstacio](https://github.com/luizstacio)! - Improve Fuel SDK detecction handler and add version method

- [#875](https://github.com/FuelLabs/fuels-wallet/pull/875) [`e446225`](https://github.com/FuelLabs/fuels-wallet/commit/e446225d39772b3615a923d01539559940f085f0) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: dispatch current account null when current account is not connected

- [#864](https://github.com/FuelLabs/fuels-wallet/pull/864) [`c6e3069`](https://github.com/FuelLabs/fuels-wallet/commit/c6e3069d633e25bbf52dc9ee9257c36d0bf6a9bb) Thanks [@luizstacio](https://github.com/luizstacio)! - Update fuels package to latest version

### Patch Changes

- [#877](https://github.com/FuelLabs/fuels-wallet/pull/877) [`b13f13a`](https://github.com/FuelLabs/fuels-wallet/commit/b13f13a4ee1db41610fcca1f4deed7a9e509ca54) Thanks [@luizstacio](https://github.com/luizstacio)! - Update to use @fuels/assets package for assets metadata.

- [#876](https://github.com/FuelLabs/fuels-wallet/pull/876) [`7696757`](https://github.com/FuelLabs/fuels-wallet/commit/76967574d628bc0f96fb8df56afd920440f24815) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: update fuels-ts sdk and move from provider sync to async.

- [#874](https://github.com/FuelLabs/fuels-wallet/pull/874) [`ca7d599`](https://github.com/FuelLabs/fuels-wallet/commit/ca7d599e89aed4f7522dd1322810598f38357e12) Thanks [@luizstacio](https://github.com/luizstacio)! - feat: add bech32 to hex feature on addresses

- Updated dependencies [[`2a0282e`](https://github.com/FuelLabs/fuels-wallet/commit/2a0282eff86def9a45a394320f15c5eeecc140f9), [`86b72b9`](https://github.com/FuelLabs/fuels-wallet/commit/86b72b98fbe8441d6327f7283bf27b6603664821), [`b13f13a`](https://github.com/FuelLabs/fuels-wallet/commit/b13f13a4ee1db41610fcca1f4deed7a9e509ca54), [`7696757`](https://github.com/FuelLabs/fuels-wallet/commit/76967574d628bc0f96fb8df56afd920440f24815), [`e446225`](https://github.com/FuelLabs/fuels-wallet/commit/e446225d39772b3615a923d01539559940f085f0), [`c6e3069`](https://github.com/FuelLabs/fuels-wallet/commit/c6e3069d633e25bbf52dc9ee9257c36d0bf6a9bb)]:
  - @fuel-wallet/sdk@0.13.0
  - @fuel-wallet/types@0.13.0

## 0.12.3

### Patch Changes

- [#853](https://github.com/FuelLabs/fuels-wallet/pull/853) [`1382e00`](https://github.com/FuelLabs/fuels-wallet/commit/1382e00a849ee1b8d013c16e6cd6db82b33b343e) Thanks [@luizstacio](https://github.com/luizstacio)! - Update CRX deps and permissions

- Updated dependencies [[`1382e00`](https://github.com/FuelLabs/fuels-wallet/commit/1382e00a849ee1b8d013c16e6cd6db82b33b343e)]:
  - @fuel-wallet/types@0.12.3
  - @fuel-wallet/sdk@0.12.3

## 0.12.2

### Patch Changes

- [#850](https://github.com/FuelLabs/fuels-wallet/pull/850) [`fd36e30`](https://github.com/FuelLabs/fuels-wallet/commit/fd36e30dc3ae410d5aebe3472ac20e6372582ac1) Thanks [@luizstacio](https://github.com/luizstacio)! - Update ToS location

- Updated dependencies []:
  - @fuel-wallet/sdk@0.12.2
  - @fuel-wallet/types@0.12.2

## 0.12.1

### Patch Changes

- [#842](https://github.com/FuelLabs/fuels-wallet/pull/842) [`9491f56`](https://github.com/FuelLabs/fuels-wallet/commit/9491f56dfb73c9e7941b4f5a0ea2aeb8016fe894) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: improve alerts of "export seed" and "export private key" screens

- [#841](https://github.com/FuelLabs/fuels-wallet/pull/841) [`09258e1`](https://github.com/FuelLabs/fuels-wallet/commit/09258e19898865071f43eebcc07251c40f2a4d0e) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: tx fee loader

- [#838](https://github.com/FuelLabs/fuels-wallet/pull/838) [`9c40a6e`](https://github.com/FuelLabs/fuels-wallet/commit/9c40a6e6d4e96ad81b0da8f72196baec980b346c) Thanks [@luizstacio](https://github.com/luizstacio)! - Add upgrade database to beta-4

- [#837](https://github.com/FuelLabs/fuels-wallet/pull/837) [`badd641`](https://github.com/FuelLabs/fuels-wallet/commit/badd6419880b0cf9b53afb36bca1b27c111b5614) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: update to fuels 0.53.0

- [#831](https://github.com/FuelLabs/fuels-wallet/pull/831) [`2b5c363`](https://github.com/FuelLabs/fuels-wallet/commit/2b5c36351a27c3d69e0babb8214104102848bb2e) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix sentry report errors

- [#827](https://github.com/FuelLabs/fuels-wallet/pull/827) [`7851c3e`](https://github.com/FuelLabs/fuels-wallet/commit/7851c3e42d1ba289d0854c8cbfce74b400a8d8b6) Thanks [@pedronauck](https://github.com/pedronauck)! - Add light and dark theme support

- [#844](https://github.com/FuelLabs/fuels-wallet/pull/844) [`6835a9d`](https://github.com/FuelLabs/fuels-wallet/commit/6835a9dddaef1f8be0450a69cb5966c8f0620564) Thanks [@luizstacio](https://github.com/luizstacio)! - Add open explorer on transaction screen

- [#845](https://github.com/FuelLabs/fuels-wallet/pull/845) [`c76cc43`](https://github.com/FuelLabs/fuels-wallet/commit/c76cc4318aa720fdcb22e93371f19d174cc602e6) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix buttons colors on receive page

- Updated dependencies [[`09258e1`](https://github.com/FuelLabs/fuels-wallet/commit/09258e19898865071f43eebcc07251c40f2a4d0e), [`badd641`](https://github.com/FuelLabs/fuels-wallet/commit/badd6419880b0cf9b53afb36bca1b27c111b5614), [`7851c3e`](https://github.com/FuelLabs/fuels-wallet/commit/7851c3e42d1ba289d0854c8cbfce74b400a8d8b6)]:
  - @fuel-wallet/sdk@0.12.1
  - @fuel-wallet/types@0.12.1

## 0.12.0

### Minor Changes

- [#833](https://github.com/FuelLabs/fuels-wallet/pull/833) [`41d306e`](https://github.com/FuelLabs/fuels-wallet/commit/41d306eb5fe33e60b9a69601fb166bb9b40a3358) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: get maxGasPerTx from chainInfo

- [#834](https://github.com/FuelLabs/fuels-wallet/pull/834) [`2ded832`](https://github.com/FuelLabs/fuels-wallet/commit/2ded832b4930b1be847e56a1f2da1c085606da1b) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: upgrade to beta-4 (fuel-core 0.20.4)

### Patch Changes

- [#830](https://github.com/FuelLabs/fuels-wallet/pull/830) [`e206fc8`](https://github.com/FuelLabs/fuels-wallet/commit/e206fc8ec5c64e41284319d3fc343f54f194cb8a) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix scroll on assets page

- Updated dependencies [[`2ded832`](https://github.com/FuelLabs/fuels-wallet/commit/2ded832b4930b1be847e56a1f2da1c085606da1b)]:
  - @fuel-wallet/types@0.12.0
  - @fuel-wallet/sdk@0.12.0

## 0.11.2

### Patch Changes

- [#821](https://github.com/FuelLabs/fuels-wallet/pull/821) [`4e08bc0`](https://github.com/FuelLabs/fuels-wallet/commit/4e08bc0edd74210de03d9e5481180641bbcc8803) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Upgrade to fuel-core 0.19.1

- Updated dependencies [[`4e08bc0`](https://github.com/FuelLabs/fuels-wallet/commit/4e08bc0edd74210de03d9e5481180641bbcc8803)]:
  - @fuel-wallet/types@0.11.2
  - @fuel-wallet/sdk@0.11.2

## 0.11.1

### Patch Changes

- [#811](https://github.com/FuelLabs/fuels-wallet/pull/811) [`a674406`](https://github.com/FuelLabs/fuels-wallet/commit/a67440640db8840f4c199a0bba47f6e82d46829a) Thanks [@matt-user](https://github.com/matt-user)! - Add support for fuel-core 0.19.0

- Updated dependencies [[`a674406`](https://github.com/FuelLabs/fuels-wallet/commit/a67440640db8840f4c199a0bba47f6e82d46829a)]:
  - @fuel-wallet/types@0.11.1
  - @fuel-wallet/sdk@0.11.1

## 0.11.0

### Minor Changes

- [#801](https://github.com/FuelLabs/fuels-wallet/pull/801) [`992d5e7`](https://github.com/FuelLabs/fuels-wallet/commit/992d5e7591206c544c072c9ef72d045e2fc56915) Thanks [@eswarasai](https://github.com/eswarasai)! - Added support for user to connect multiple accounts, even if current account is connected

- [#793](https://github.com/FuelLabs/fuels-wallet/pull/793) [`7e7300f`](https://github.com/FuelLabs/fuels-wallet/commit/7e7300fb3a3e2b3170e100a12845e1e0856aaa56) Thanks [@eswarasai](https://github.com/eswarasai)! - Implemented `addNetwork()` method on Fuel SDK enabling developers to add network

### Patch Changes

- [#813](https://github.com/FuelLabs/fuels-wallet/pull/813) [`3910e87`](https://github.com/FuelLabs/fuels-wallet/commit/3910e878aecde237e2dfad8716b36a4c0ce8fc48) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix validation on Asset Screen to allow empty image url field

- [#802](https://github.com/FuelLabs/fuels-wallet/pull/802) [`3b42a3d`](https://github.com/FuelLabs/fuels-wallet/commit/3b42a3d80a4327618b85629d6da2d998748dcbfd) Thanks [@eswarasai](https://github.com/eswarasai)! - Fixed the broken copy transaction link in send transaction screen

- [#794](https://github.com/FuelLabs/fuels-wallet/pull/794) [`3122ccd`](https://github.com/FuelLabs/fuels-wallet/commit/3122ccd08fe5eb9411bc82c182ce7fda2d274fa7) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Don't allow connecting hidden accounts

- [#792](https://github.com/FuelLabs/fuels-wallet/pull/792) [`5b6b062`](https://github.com/FuelLabs/fuels-wallet/commit/5b6b062dd608900d9e089f40c15b70cd959b8901) Thanks [@luizstacio](https://github.com/luizstacio)! - Change dependencies from @fuel-ts/\* to fuels

- [#686](https://github.com/FuelLabs/fuels-wallet/pull/686) [`98c8184`](https://github.com/FuelLabs/fuels-wallet/commit/98c818480789ead39b498a9768f989a64ff8c583) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: add support to show called methods/params passed to contract calls inside Transaction Screen

- Updated dependencies [[`98c8184`](https://github.com/FuelLabs/fuels-wallet/commit/98c818480789ead39b498a9768f989a64ff8c583), [`e94d273`](https://github.com/FuelLabs/fuels-wallet/commit/e94d27341158991679108a1d53cdb7d4864e3dec), [`7e7300f`](https://github.com/FuelLabs/fuels-wallet/commit/7e7300fb3a3e2b3170e100a12845e1e0856aaa56), [`1cdb147`](https://github.com/FuelLabs/fuels-wallet/commit/1cdb1478b34ad331daf5d9a34f5904d1083c3531), [`144d722`](https://github.com/FuelLabs/fuels-wallet/commit/144d722fb70d13aaf8cfb17fe97aa0e1719fe65e), [`f79897d`](https://github.com/FuelLabs/fuels-wallet/commit/f79897df28b0d6e63aeedc3af45ea7ad838f1803), [`98c8184`](https://github.com/FuelLabs/fuels-wallet/commit/98c818480789ead39b498a9768f989a64ff8c583)]:
  - @fuel-wallet/sdk@0.11.0
  - @fuel-wallet/types@0.11.0

## 0.10.0

### Minor Changes

- [#625](https://github.com/FuelLabs/fuels-wallet/pull/625) [`993a197`](https://github.com/FuelLabs/fuels-wallet/commit/993a197fcbb0e198df2e54810c451f4b3bb4d7fe) Thanks [@pedronauck](https://github.com/pedronauck)! - Update Fuel branding on Wallet and address minor issues on UI and UX.

- [#784](https://github.com/FuelLabs/fuels-wallet/pull/784) [`3a3fdcc`](https://github.com/FuelLabs/fuels-wallet/commit/3a3fdcc263e0fee850bae29114d80241c4b5c3ac) Thanks [@eswarasai](https://github.com/eswarasai)! - Reset auto-lock timer on user interaction

### Patch Changes

- [#786](https://github.com/FuelLabs/fuels-wallet/pull/786) [`3b82e52`](https://github.com/FuelLabs/fuels-wallet/commit/3b82e526b7b732ef5dd07791ef59246f9725cf05) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix wallet home scroll

- Updated dependencies [[`c9cd111`](https://github.com/FuelLabs/fuels-wallet/commit/c9cd1110a26e56f9f7e1fbf3a0db0873cdd043d0)]:
  - @fuel-wallet/types@0.10.0
  - @fuel-wallet/sdk@0.10.0

## 0.9.5

### Patch Changes

- [#779](https://github.com/FuelLabs/fuels-wallet/pull/779) [`7a168af`](https://github.com/FuelLabs/fuels-wallet/commit/7a168af86ef8b60b398179f8498c1106535a2988) Thanks [@luizstacio](https://github.com/luizstacio)! - Upgrade vite version

- [#771](https://github.com/FuelLabs/fuels-wallet/pull/771) [`cc341cb`](https://github.com/FuelLabs/fuels-wallet/commit/cc341cbe3ef443cb161f01eceaff1c1f3aa184cd) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - Add support to operation "Withdraw from Fuel", using MessageOut receipt

- Updated dependencies []:
  - @fuel-wallet/sdk@0.9.5
  - @fuel-wallet/types@0.9.5

## 0.9.4

### Patch Changes

- [#768](https://github.com/FuelLabs/fuels-wallet/pull/768) [`a8fecfa`](https://github.com/FuelLabs/fuels-wallet/commit/a8fecfa33435cac300791879538c7265b3c7c2e2) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: add support to transfer from message input

- Updated dependencies [[`c475816`](https://github.com/FuelLabs/fuels-wallet/commit/c475816fc5feca629e2a0cdab668a397c833ce23)]:
  - @fuel-wallet/sdk@0.9.4
  - @fuel-wallet/types@0.9.4

## 0.9.3

### Patch Changes

- [#766](https://github.com/FuelLabs/fuels-wallet/pull/766) [`6e2accf`](https://github.com/FuelLabs/fuels-wallet/commit/6e2accfa97d84239161040d37fcfc4d5aaedaabc) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - chore: upgrade sdk to 0.43.0

- Updated dependencies [[`6e2accf`](https://github.com/FuelLabs/fuels-wallet/commit/6e2accfa97d84239161040d37fcfc4d5aaedaabc)]:
  - @fuel-wallet/types@0.9.3
  - @fuel-wallet/sdk@0.9.3

## 0.9.2

### Patch Changes

- Updated dependencies [[`bad48d1`](https://github.com/FuelLabs/fuels-wallet/commit/bad48d1b3036bca6ae28ddcc0f97cf921c6c0ab7)]:
  - @fuel-wallet/sdk@0.9.2
  - @fuel-wallet/types@0.9.2

## 0.9.1

### Patch Changes

- [#754](https://github.com/FuelLabs/fuels-wallet/pull/754) [`2431f14`](https://github.com/FuelLabs/fuels-wallet/commit/2431f14bde68510dd626206a34c542f1762e3ff4) Thanks [@sarahschwartz](https://github.com/sarahschwartz)! - Text on screens updated to be more concise and readable

- Updated dependencies []:
  - @fuel-wallet/sdk@0.9.1
  - @fuel-wallet/types@0.9.1

## 0.9.0

### Minor Changes

- [#749](https://github.com/FuelLabs/fuels-wallet/pull/749) [`bc0eb33`](https://github.com/FuelLabs/fuels-wallet/commit/bc0eb33046555e5d75eb4fbe08ef8bea9d0d28de) Thanks [@eswarasai](https://github.com/eswarasai)! - Fixed edit account not updating the account list

- [#741](https://github.com/FuelLabs/fuels-wallet/pull/741) [`3aa6d4c`](https://github.com/FuelLabs/fuels-wallet/commit/3aa6d4cbc3d61dc172db523a0cf988c1242de963) Thanks [@tomiiide](https://github.com/tomiiide)! - Auto generate names for new accounts

- [#740](https://github.com/FuelLabs/fuels-wallet/pull/740) [`a58a807`](https://github.com/FuelLabs/fuels-wallet/commit/a58a8072f61175f3f2b82188da7145f2988d644d) Thanks [@eswarasai](https://github.com/eswarasai)! - Updated the texts on the screens

- [#723](https://github.com/FuelLabs/fuels-wallet/pull/723) [`0f5fc2e`](https://github.com/FuelLabs/fuels-wallet/commit/0f5fc2efe1316743f1ab938200b02f7c7b05dd53) Thanks [@eswarasai](https://github.com/eswarasai)! - Modified network add user experience

- [#691](https://github.com/FuelLabs/fuels-wallet/pull/691) [`df19c24`](https://github.com/FuelLabs/fuels-wallet/commit/df19c24391c5e5fdedf90fdbb8786ebff96996f6) Thanks [@eswarasai](https://github.com/eswarasai)! - Improved change password UX and information structure.

### Patch Changes

- [#748](https://github.com/FuelLabs/fuels-wallet/pull/748) [`372dc88`](https://github.com/FuelLabs/fuels-wallet/commit/372dc8828ab0777cc5bed139cebe5ba39c5d3817) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: upgrade fuels

- Updated dependencies [[`372dc88`](https://github.com/FuelLabs/fuels-wallet/commit/372dc8828ab0777cc5bed139cebe5ba39c5d3817)]:
  - @fuel-wallet/types@0.9.0
  - @fuel-wallet/sdk@0.9.0

## 0.8.0

### Minor Changes

- [#733](https://github.com/FuelLabs/fuels-wallet/pull/733) [`147d01b`](https://github.com/FuelLabs/fuels-wallet/commit/147d01b1ff3b74bae9a9a7224c124d37baa1d64b) Thanks [@luizstacio](https://github.com/luizstacio)! - Update view recovery phrase flow.

- [#641](https://github.com/FuelLabs/fuels-wallet/pull/641) [`0c65d22`](https://github.com/FuelLabs/fuels-wallet/commit/0c65d22bab404a5bffb399b5ea4dabe6b1f91022) Thanks [@eswarasai](https://github.com/eswarasai)! - Add account name on home and tx preview

- [#734](https://github.com/FuelLabs/fuels-wallet/pull/734) [`6ba23b4`](https://github.com/FuelLabs/fuels-wallet/commit/6ba23b4261f949e326f3874acb1e68cb0571a145) Thanks [@luizstacio](https://github.com/luizstacio)! - Hide faucet button for other networks

- [#722](https://github.com/FuelLabs/fuels-wallet/pull/722) [`5eab64a`](https://github.com/FuelLabs/fuels-wallet/commit/5eab64af791dd6da237da7c97c4a35a13a4be6b4) Thanks [@eswarasai](https://github.com/eswarasai)! - Modified network url validation rules

- [#596](https://github.com/FuelLabs/fuels-wallet/pull/596) [`cccda5f`](https://github.com/FuelLabs/fuels-wallet/commit/cccda5f74fd3f9c8672ccbc3a1659fa69a66d48e) Thanks [@tomiiide](https://github.com/tomiiide)! - Create terms of use page

- [#674](https://github.com/FuelLabs/fuels-wallet/pull/674) [`8b60303`](https://github.com/FuelLabs/fuels-wallet/commit/8b60303cf5a730af4ed93e29126465028afae123) Thanks [@eswarasai](https://github.com/eswarasai)! - Add hide account feature

### Patch Changes

- [#738](https://github.com/FuelLabs/fuels-wallet/pull/738) [`87fa40d`](https://github.com/FuelLabs/fuels-wallet/commit/87fa40d7b1a8e88815fc7bb9e5df501595e5f6cf) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix transaction preview for transactions to the same address.

- [#739](https://github.com/FuelLabs/fuels-wallet/pull/739) [`6fba5f9`](https://github.com/FuelLabs/fuels-wallet/commit/6fba5f9e93653f2b7244f1ef6428f612fd1a91fa) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix Wallet auto locker.

- [#735](https://github.com/FuelLabs/fuels-wallet/pull/735) [`b0f980e`](https://github.com/FuelLabs/fuels-wallet/commit/b0f980e07181acc45d9834d11f6e1cddd0d9978b) Thanks [@luizstacio](https://github.com/luizstacio)! - Improve error handling when importing a privateKey that already exists

- [#692](https://github.com/FuelLabs/fuels-wallet/pull/692) [`cb9340c`](https://github.com/FuelLabs/fuels-wallet/commit/cb9340cfa919647d47362aa6eda69764db7b65bd) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat(infra): improve dev linking with local deps (fuel-ui and fuel-ts)

- [#678](https://github.com/FuelLabs/fuels-wallet/pull/678) [`dbda3f6`](https://github.com/FuelLabs/fuels-wallet/commit/dbda3f64295f70fdedd3ad4a6a1f53076d3205e0) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix typo

- [#697](https://github.com/FuelLabs/fuels-wallet/pull/697) [`6953201`](https://github.com/FuelLabs/fuels-wallet/commit/6953201d0ae1fb2f506ea33707641ee6950d8097) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - fix: vite config

- [#726](https://github.com/FuelLabs/fuels-wallet/pull/726) [`c8b2163`](https://github.com/FuelLabs/fuels-wallet/commit/c8b2163371b2b7f53fb2046d74f2ab4005335750) Thanks [@matt-user](https://github.com/matt-user)! - fix: broadcast connection deletions

- [#737](https://github.com/FuelLabs/fuels-wallet/pull/737) [`d9b8c61`](https://github.com/FuelLabs/fuels-wallet/commit/d9b8c61bcab10cd51cd80c0c02e5a048ba8026a6) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix transfer of other tokens

- Updated dependencies []:
  - @fuel-wallet/sdk@0.8.0
  - @fuel-wallet/types@0.8.0

## 0.7.2

### Patch Changes

- [#666](https://github.com/FuelLabs/fuels-wallet/pull/666) [`a48fb2b`](https://github.com/FuelLabs/fuels-wallet/commit/a48fb2b86e97e4b2176e5adfee2fa9ff8e629eeb) Thanks [@luizstacio](https://github.com/luizstacio)! - Fix preview tx view

- Updated dependencies [[`a48fb2b`](https://github.com/FuelLabs/fuels-wallet/commit/a48fb2b86e97e4b2176e5adfee2fa9ff8e629eeb)]:
  - @fuel-wallet/sdk@0.7.2
  - @fuel-wallet/types@0.7.2

## 0.7.1

### Patch Changes

- [#616](https://github.com/FuelLabs/fuels-wallet/pull/616) [`8419f7d`](https://github.com/FuelLabs/fuels-wallet/commit/8419f7ddd8faf8a793012cbe93b88ff4b3c1d554) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - import account from mnemonic with 12, 15, 18, 21, 24 words

- [#600](https://github.com/FuelLabs/fuels-wallet/pull/600) [`eb41aed`](https://github.com/FuelLabs/fuels-wallet/commit/eb41aed79bb0e3636d1b23e85c3269763dcc09d7) Thanks [@matt-user](https://github.com/matt-user)! - Update network compatibility to fuel-core v0.17.3

- Updated dependencies [[`8419f7d`](https://github.com/FuelLabs/fuels-wallet/commit/8419f7ddd8faf8a793012cbe93b88ff4b3c1d554), [`eb41aed`](https://github.com/FuelLabs/fuels-wallet/commit/eb41aed79bb0e3636d1b23e85c3269763dcc09d7)]:
  - @fuel-wallet/types@0.7.1
  - @fuel-wallet/sdk@0.7.1

## 0.7.0

### Patch Changes

- [#593](https://github.com/FuelLabs/fuels-wallet/pull/593) [`f4bd2d5`](https://github.com/FuelLabs/fuels-wallet/commit/f4bd2d563b457de221de46b14cb0cae2ccbe9feb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: AddAssetRequest screen now support adding multiple assets

- [#602](https://github.com/FuelLabs/fuels-wallet/pull/602) [`4b6952c`](https://github.com/FuelLabs/fuels-wallet/commit/4b6952c1906076226346009b868386ee68b854c4) Thanks [@luizstacio](https://github.com/luizstacio)! - Update Wallet Created screen to show pin your Wallet instructions.

- [#592](https://github.com/FuelLabs/fuels-wallet/pull/592) [`035088c`](https://github.com/FuelLabs/fuels-wallet/commit/035088c6275da7a35481c06042f55f995d6ce902) Thanks [@luizstacio](https://github.com/luizstacio)! - Start versioning Wallet

- Updated dependencies [[`f4bd2d5`](https://github.com/FuelLabs/fuels-wallet/commit/f4bd2d563b457de221de46b14cb0cae2ccbe9feb), [`ac3e822`](https://github.com/FuelLabs/fuels-wallet/commit/ac3e822ec0900e73602b760656f097cdd46e90df), [`83ccac3`](https://github.com/FuelLabs/fuels-wallet/commit/83ccac333d36b8a286832cdc0f6576b8f088965d)]:
  - @fuel-wallet/sdk@0.7.0
  - @fuel-wallet/types@0.7.0

## 0.7.0

### Patch Changes

- [#593](https://github.com/FuelLabs/fuels-wallet/pull/593) [`f4bd2d5`](https://github.com/FuelLabs/fuels-wallet/commit/f4bd2d563b457de221de46b14cb0cae2ccbe9feb) Thanks [@LuizAsFight](https://github.com/LuizAsFight)! - feat: AddAssetRequest screen now support adding multiple assets

- [#602](https://github.com/FuelLabs/fuels-wallet/pull/602) [`4b6952c`](https://github.com/FuelLabs/fuels-wallet/commit/4b6952c1906076226346009b868386ee68b854c4) Thanks [@luizstacio](https://github.com/luizstacio)! - Update Wallet Created screen to show pin your Wallet instructions.

- [#592](https://github.com/FuelLabs/fuels-wallet/pull/592) [`035088c`](https://github.com/FuelLabs/fuels-wallet/commit/035088c6275da7a35481c06042f55f995d6ce902) Thanks [@luizstacio](https://github.com/luizstacio)! - Start versioning Wallet

- Updated dependencies [[`f4bd2d5`](https://github.com/FuelLabs/fuels-wallet/commit/f4bd2d563b457de221de46b14cb0cae2ccbe9feb), [`ac3e822`](https://github.com/FuelLabs/fuels-wallet/commit/ac3e822ec0900e73602b760656f097cdd46e90df), [`83ccac3`](https://github.com/FuelLabs/fuels-wallet/commit/83ccac333d36b8a286832cdc0f6576b8f088965d)]:
  - @fuel-wallet/sdk@0.7.0
  - @fuel-wallet/types@0.7.0
