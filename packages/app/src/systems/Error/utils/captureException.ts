import type { ErrorExtraData } from '@fuel-wallet/types';

type ErrorReporter = (
  error: Error,
  properties: Record<string, unknown>
) => void;

let reportError: ErrorReporter | undefined;

export function setErrorReporter(reporter: ErrorReporter) {
  reportError = reporter;
}

export function captureException(
  error: Error | string,
  extra?: Partial<ErrorExtraData> & Record<string, unknown>
) {
  reportError?.(typeof error === 'string' ? new Error(error) : error, {
    ...extra,
    manual: true,
  });
}
