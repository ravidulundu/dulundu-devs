/* eslint-disable no-console */
/**
 * Centralized logging utility
 * Use this instead of console.log to comply with linting rules.
 */
export const Logger = {
  info: (message: string, data?: unknown): void => {
    console.log(`[INFO] ${message}`, data ?? '');
  },
  error: (message: string, data?: unknown): void => {
    console.error(`[ERROR] ${message}`, data ?? '');
  },
  warn: (message: string, data?: unknown): void => {
    console.warn(`[WARN] ${message}`, data ?? '');
  },
  debug: (message: string, data?: unknown): void => {
    if (import.meta.env.MODE !== 'production') {
      console.log(`[DEBUG] ${message}`, data ?? '');
    }
  },
};
/* eslint-enable no-console */
