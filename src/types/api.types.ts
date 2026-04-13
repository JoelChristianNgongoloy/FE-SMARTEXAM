// ---------------------------------------------------------------------------
// Generic API response envelope (matches backend ApiResponse<T>)
// ---------------------------------------------------------------------------

export interface ApiErrorDetails {
  code: string;
  message: string;
  detail?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  error?: ApiErrorDetails;
  timestamp: string;
}

// ---------------------------------------------------------------------------
// Backend error codes → human-readable messages (i18n)
// ---------------------------------------------------------------------------

import i18n from '@/lib/i18n';

export const ERROR_MESSAGES: Record<string, string> = new Proxy({} as Record<string, string>, {
  get(_target, prop: string) {
    const key = `errorCode.${prop}`;
    const translated = i18n.t(key);
    return translated !== key ? translated : undefined;
  },
  has(_target, prop: string) {
    const key = `errorCode.${prop}`;
    return i18n.exists(key);
  },
});
