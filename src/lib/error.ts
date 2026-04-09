import { HTTPError } from 'ky';
import type { ApiResponse, ApiErrorDetails } from '@/types/api.types';
import { ERROR_MESSAGES } from '@/types/api.types';

// ---------------------------------------------------------------------------
// Parse any error into a user-friendly Indonesian message
// ---------------------------------------------------------------------------

const FALLBACK_MESSAGE = 'Terjadi kesalahan. Silakan coba lagi.';
const NETWORK_MESSAGE = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';

/**
 * Extracts a human-readable Indonesian error message from any thrown error.
 *
 * Handles:
 *  - ky HTTPError with backend ApiResponse body
 *  - Network/timeout errors
 *  - Generic Error objects
 */
export async function getErrorMessage(error: unknown): Promise<string> {
  // ky HTTPError — try to parse the JSON body
  if (error instanceof HTTPError) {
    try {
      const body = await error.response.json() as ApiResponse;

      // 1. Try mapped error code first (most specific)
      if (body.error?.code && ERROR_MESSAGES[body.error.code]) {
        return ERROR_MESSAGES[body.error.code];
      }

      // 2. Validation errors — body.data may hold field→message map
      if (body.error?.code === 'SE-CMN-006' && body.data && typeof body.data === 'object') {
        const fieldErrors = Object.values(body.data as Record<string, string>);
        if (fieldErrors.length > 0) {
          return fieldErrors.join('. ');
        }
      }

      // 3. Use the backend message if present
      if (body.error?.message) {
        return body.error.message;
      }

      // 4. Top-level message
      if (body.message && body.message !== 'Operation failed') {
        return body.message;
      }
    } catch {
      // JSON parse failed — fall through
    }

    // HTTP status-based fallback
    const status = error.response.status;
    if (status === 401) return 'Sesi Anda telah berakhir. Silakan login kembali.';
    if (status === 403) return 'Anda tidak memiliki akses untuk melakukan ini.';
    if (status === 404) return 'Data tidak ditemukan.';
    if (status === 409) return 'Data sudah ada.';
    if (status === 413) return 'Ukuran file terlalu besar.';
    if (status === 429) return 'Terlalu banyak percobaan. Tunggu sebentar.';
    if (status >= 500) return 'Terjadi kesalahan pada server. Coba lagi nanti.';

    return FALLBACK_MESSAGE;
  }

  // Network / fetch errors
  if (error instanceof TypeError && error.message === 'Failed to fetch') {
    return NETWORK_MESSAGE;
  }

  // Generic Error
  if (error instanceof Error) {
    return error.message || FALLBACK_MESSAGE;
  }

  return FALLBACK_MESSAGE;
}

/**
 * Extract the raw ApiErrorDetails (code, message, detail) if available.
 * Useful for programmatic branching (e.g. redirect on token expiry).
 */
export async function getApiError(error: unknown): Promise<ApiErrorDetails | null> {
  if (error instanceof HTTPError) {
    try {
      const body = await error.response.clone().json() as ApiResponse;
      return body.error ?? null;
    } catch {
      return null;
    }
  }
  return null;
}
