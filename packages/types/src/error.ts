export type FuelWalletError = {
  timestamp?: number;
  id?: string;
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  error?: Error | ErrorEvent | { message: string; stack?: any };
};

export type ErrorExtraData = {
  timestamp: number;
  location: string;
  pathname: string;
  hash: string;
  counts?: number;
};

/** @deprecated Use ErrorExtraData. */
export type SentryExtraErrorData = ErrorExtraData;

export type StoredFuelWalletError = {
  error: Error;
  extra: ErrorExtraData;
  id: string;
};
