import ky from 'ky';
import { useAuthStore } from '@/stores/auth.store';

const prefixUrl = import.meta.env.VITE_API_BASE_URL || '/api';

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
          // Attempt silent token refresh (use plain ky to avoid hook recursion)
          const refreshRes = await ky
            .post('v1/auth/refresh-token', {
              prefixUrl,
              json: { refreshToken: state.refreshToken },
            })
            .json<{ data: { token: string; refreshToken: string; user: unknown } }>();

          const { mapUserResponseToStoreUser } = await import('@/types/auth.types');
          state.login(
            mapUserResponseToStoreUser(refreshRes.data.user),
            refreshRes.data.token,
            refreshRes.data.refreshToken,
          );

          // Retry original request with new token (use native fetch to avoid hook recursion)
          request.headers.set('Authorization', `Bearer ${refreshRes.data.token}`);
          return fetch(request);
        } catch {
          // Refresh failed → force logout
          state.logout();
          window.location.href = '/login';
        }
      },
    ],
  },
});
