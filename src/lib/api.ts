import ky from 'ky';
import { useAuthStore } from '@/stores/auth.store';
import { mapUserResponseToStoreUser } from '@/types/auth.types';
import type { UserResponse } from '@/types/auth.types';

const prefixUrl = import.meta.env.VITE_API_BASE_URL || '/api';

// ── Refresh token mutex ─────────────────────────────────
// Prevents multiple concurrent 401s from triggering parallel refresh calls.
let refreshPromise: Promise<{ token: string; refreshToken: string; user: UserResponse }> | null = null;

export const api = ky.create({
  prefixUrl,
  timeout: 30_000,
  retry: { limit: 0 },
  hooks: {
    beforeRequest: [
      (request) => {
        const token = useAuthStore.getState().accessToken;
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`);
        }
      },
    ],
    afterResponse: [
      async (request, _options, response) => {
        if (response.status !== 401) return;

        const state = useAuthStore.getState();

        // No refresh token → force logout
        if (!state.refreshToken) {
          state.logout();
          window.location.href = '/login';
          return;
        }

        try {
          // If a refresh is already in-flight, wait for it instead of firing another
          if (!refreshPromise) {
            refreshPromise = ky
              .post('v1/auth/refresh-token', {
                prefixUrl,
                json: { refreshToken: state.refreshToken },
              })
              .json<{ data: { token: string; refreshToken: string; user: UserResponse } }>()
              .then((res) => res.data)
              .finally(() => { refreshPromise = null; });
          }

          const refreshData = await refreshPromise;

          useAuthStore.getState().login(
            mapUserResponseToStoreUser(refreshData.user),
            refreshData.token,
            refreshData.refreshToken,
          );

          // Retry original request with new token (use native fetch to avoid hook recursion)
          request.headers.set('Authorization', `Bearer ${refreshData.token}`);
          return fetch(request);
        } catch {
          // Refresh failed → force logout
          refreshPromise = null;
          useAuthStore.getState().logout();
          window.location.href = '/login';
        }
      },
    ],
  },
});
