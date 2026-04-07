import { createRoute, createRouter, redirect } from '@tanstack/react-router';
import { rootRoute } from './routes/__root';
import { useAuthStore } from '@/stores/auth.store';
import type { Role } from '@/stores/auth.store';

// Layouts
import AuthenticatedLayout from '@/components/layout/AuthenticatedLayout';
import PublicLayout from '@/components/layout/PublicLayout';

// Pages
import LoginPage from '@/pages/auth/LoginPage';
import ForbiddenPage from '@/pages/ForbiddenPage';
import DashboardPage from '@/pages/DashboardPage';
import QuestionBankPage from '@/pages/exams/QuestionBankPage';
import ExamListPage from '@/pages/exams/ExamListPage';
import AvailableExamsPage from '@/pages/my-exams/AvailableExamsPage';
import ExamHistoryPage from '@/pages/my-exams/ExamHistoryPage';
import UserListPage from '@/pages/users/UserListPage';
import TeachersPage from '@/pages/users/TeachersPage';
import ReportsPage from '@/pages/ReportsPage';
import SettingsPage from '@/pages/SettingsPage';
import UserAddPage from '@/pages/users/UserAddPage';
import UserEditPage from '@/pages/users/UserEditPage';
import UserInformation from '@/pages/users/UserInformation';
import UserReporting from '@/pages/users/UserReporting';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function requireAuth() {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) {
    throw redirect({ to: '/login', search: { redirect: location.pathname } });
  }
}

/** * Perbaikan Guard: 
 * Langsung eksekusi pengecekan di dalam fungsi beforeLoad
 */
const checkRole = (roles: Role[]) => {
  requireAuth();
  const { user } = useAuthStore.getState();
  if (!user || !roles.includes(user.role)) {
    throw redirect({ to: '/forbidden' });
  }
};

// ---------------------------------------------------------------------------
// Layout Routes
// ---------------------------------------------------------------------------

const authenticatedRoute = createRoute({
  id: 'authenticated',
  getParentRoute: () => rootRoute,
  beforeLoad: () => requireAuth(),
  component: AuthenticatedLayout,
});

const publicRoute = createRoute({
  id: 'public',
  getParentRoute: () => rootRoute,
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState();
    if (isAuthenticated) {
      throw redirect({ to: '/dashboard' });
    }
  },
  component: PublicLayout,
});

// ---------------------------------------------------------------------------
// ROUTE REGISTRY
// ---------------------------------------------------------------------------

const protectedRoutes = [
  // Root → redirect ke /dashboard
  createRoute({
    getParentRoute: () => authenticatedRoute,
    path: '/',
    beforeLoad: () => { throw redirect({ to: '/dashboard' }); },
    component: DashboardPage,
  }),

  // Dashboard
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/dashboard', component: DashboardPage }),

  // Forbidden
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/forbidden', component: ForbiddenPage }),

  // Manajemen Pengguna (Admin Only)
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/list', component: UserListPage, beforeLoad: () => checkRole(['admin']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/add', component: UserAddPage, beforeLoad: () => checkRole(['admin']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/edit/$userId', component: UserEditPage, beforeLoad: () => checkRole(['admin']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/detail/$userId', component: UserInformation, beforeLoad: () => checkRole(['admin']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/teachers', component: TeachersPage, beforeLoad: () => checkRole(['admin']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/report/$userId', component: UserReporting, beforeLoad: () => checkRole(['admin']) }),

  // Manajemen Ujian (Admin & Teacher)
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/question-bank', component: QuestionBankPage, beforeLoad: () => checkRole(['admin', 'teacher']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/list', component: ExamListPage, beforeLoad: () => checkRole(['admin', 'teacher']) }),

  // Ujian Saya (Student Only)
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available', component: AvailableExamsPage, beforeLoad: () => checkRole(['student']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/history', component: ExamHistoryPage, beforeLoad: () => checkRole(['student']) }),

  // Laporan
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/reports', component: ReportsPage, beforeLoad: () => checkRole(['admin', 'teacher']) }),

  // Pengaturan
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/settings', component: SettingsPage, beforeLoad: () => checkRole(['admin']) }),
] as const;

const publicRoutes = [
  createRoute({ getParentRoute: () => publicRoute, path: '/login', component: LoginPage }),
] as const;

// ---------------------------------------------------------------------------
// Router Setup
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