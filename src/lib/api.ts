import ky from 'ky';

export const api = ky.create({
  prefixUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30_000,
  retry: { limit: 2, methods: ['get'] },
  hooks: {
    beforeRequest: [
      (request) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`);
        }
      },
    ],
    afterResponse: [
      async (_request, _options, response) => {
        if (response.status === 401) {
          // Dynamically import to avoid circular dependency
          const { useAuthStore } = await import('@/stores/auth.store');
          useAuthStore.getState().logout();
          window.location.href = '/login';
        }
      },
    ],
  },
});
