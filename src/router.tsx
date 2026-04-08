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
import AddNewExams from '@/pages/exams/AddNewExams';
import AddQuestionsPage from '@/pages/exams/AddQuestions';
import AddMultipleChoicePage from '@/pages/exams/AddMultipleChoice';
import ExamManagement from '@/pages/exams/ExamManagement';
import AvailableExamsPage from '@/pages/my-exams/AvailableExamsPage';
import ExamHistoryPage from '@/pages/my-exams/ExamHistoryPage';
import UserListPage from '@/pages/users/UserListPage';
import TeachersPage from '@/pages/users/TeachersPage';
import ReportsPage from '@/pages/ReportsPage';
import SettingsPage from '@/pages/SettingsPage';
import DetailExamPage from '@/pages/my-exams/DetailExamPage';
import { create } from "zustand";
import ViewExamPage from "./pages/my-exams/ViewExamPage";
import ExamTestPage from "./pages/my-exams/ExamTestPage";
import ResultExamPage from "./pages/my-exams/ResultExamPage";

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

  // Manajemen Ujian — admin & teacher
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/question-bank', component: QuestionBankPage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/list', component: ExamListPage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/add-new', component: AddNewExams, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/add-questions', component: AddQuestionsPage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/add-multiple-choice', component: AddMultipleChoicePage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/management', component: ExamManagement, beforeLoad: requireRole('admin', 'teacher') }),

  // Ujian Saya — student
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available', component: AvailableExamsPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available/$examId', component: DetailExamPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available/$examId/$testId', component: ViewExamPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/take-test', component: ExamTestPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/result', component: ResultExamPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/history', component: ExamHistoryPage, beforeLoad: requireRole('student') }),

  // Ujian Saya (Student Only)
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available', component: AvailableExamsPage, beforeLoad: () => checkRole(['student']) }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/history', component: ExamHistoryPage, beforeLoad: () => checkRole(['student']) }),

  // Manajemen Mata Kuliah - admin only
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/course/list', component: CourseListPage, beforeLoad: requireRole('admin') }),
  createRoute({getParentRoute: () => authenticatedRoute, path: '/course/list/add', component: AddCoursePage, beforeLoad: requireRole('admin')}),

  // Laporan — admin & teacher
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/reports', component: ReportsPage, beforeLoad: requireRole('admin', 'teacher') }),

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