/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FUEL_PROVIDER_URL: string;
  readonly VITE_FUEL_FAUCET_URL: string;
  readonly VITE_MNEMONIC_WORDS: number;
  readonly VITE_APP_VERSION: string;
  readonly VITE_CRX: string;
  readonly VITE_CRX_VERSION_API: string;
  readonly VITE_CRX_NAME: string;
  readonly VITE_AUTO_LOCK_IN_MINUTES: number;
  readonly VITE_POSTHOG_KEY: string;
  readonly VITE_POSTHOG_HOST: string;
  readonly VITE_IGNORE_ERRORS: string;
  readonly VITE_ECOSYSTEM_PROJECTS_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Add script module importing
declare module '*?script&module' {
  const src: string;
  export default src;
}
declare module '*.svg' {
  const src: string;
  export default src;
}

// Add script  importing
declare module '*?script' {
  const src: string;
  export default src;
}

declare module '@fuel-wallet/ui/unsafe-passwords' {
  const src: string[];
  export default src;
}
