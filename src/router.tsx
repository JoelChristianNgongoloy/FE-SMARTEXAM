import { createRoute, createRouter, redirect } from '@tanstack/react-router';
import { rootRoute } from './routes/__root';
import { useAuthStore } from '@/stores/auth.store';

// Layouts
import AuthenticatedLayout from '@/components/layout/AuthenticatedLayout';
import PublicLayout from '@/components/layout/PublicLayout';

// Pages
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';

// ---------------------------------------------------------------------------
// Layout Routes (middleware auth guard di sini)
// ---------------------------------------------------------------------------

const authenticatedRoute = createRoute({
  id: 'authenticated',
  getParentRoute: () => rootRoute,
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) {
      throw redirect({ to: '/login', search: { redirect: location.pathname } });
    }
  },
  component: AuthenticatedLayout,
});

const publicRoute = createRoute({
  id: 'public',
  getParentRoute: () => rootRoute,
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState();
    if (isAuthenticated) {
      throw redirect({ to: '/' });
    }
  },
  component: PublicLayout,
});

// ---------------------------------------------------------------------------
// ROUTE REGISTRY — Daftar semua halaman di sini
// ---------------------------------------------------------------------------

// Protected — butuh login
const protectedRoutes = [
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/', component: DashboardPage }),
  // Tambah halaman protected di bawah ini:
  // createRoute({ getParentRoute: () => authenticatedRoute, path: '/courses', component: CoursesPage }),
] as const;

// Public — tanpa login (redirect ke / kalau sudah login)
const publicRoutes = [
  createRoute({ getParentRoute: () => publicRoute, path: '/login', component: LoginPage }),
  createRoute({ getParentRoute: () => publicRoute, path: '/register', component: RegisterPage }),
  // Tambah halaman public di bawah ini:
  // createRoute({ getParentRoute: () => publicRoute, path: '/forgot-password', component: ForgotPasswordPage }),
] as const;

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------

const routeTree = rootRoute.addChildren([
  publicRoute.addChildren([...publicRoutes]),
  authenticatedRoute.addChildren([...protectedRoutes]),
]);

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
