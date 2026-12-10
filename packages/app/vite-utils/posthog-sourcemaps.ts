import { execFileSync } from 'node:child_process';

// Must run before zipping, or the published zip ships without the chunk ids.
export function injectSourceMapIds(dir: string, version: string) {
  if (!process.env.POSTHOG_CLI_ENV_ID) return;
  try {
    execFileSync(
      'pnpm',
      [
        'exec',
        'posthog-cli',
        'sourcemap',
        'inject',
        '--directory',
        dir,
        '--project',
        'fuel-wallet',
        '--version',
        version,
      ],
      { stdio: 'inherit' }
    );
  } catch (error) {
    console.warn('PostHog source map injection failed, continuing', error);
  }
}
