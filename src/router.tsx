import { createRoute, createRouter, redirect } from '@tanstack/react-router';
import { rootRoute } from './routes/__root';
import { useAuthStore } from '@/stores/auth.store';
import type { Role } from '@/stores/auth.store';

// Layouts
import AuthenticatedLayout from '@/components/layout/AuthenticatedLayout';
import PublicLayout from '@/components/layout/PublicLayout';

// Pages
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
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
import DetailExamPage from '@/pages/my-exams/DetailExamPage';
import ViewExamPage from "./pages/my-exams/ViewExamPage";
import ExamTestPage from "./pages/my-exams/ExamTestPage";
import ResultExamPage from "./pages/my-exams/ResultExamPage";
import UserAddPage from "./pages/users/UserAddPage";
import UserEditPage from "./pages/users/UserEditPage";
import AddNewExamsPage from "./pages/exams/AddNewExams";
import AddQuestionsPage from "./pages/exams/AddQuestions";
import AddMultipleChoicePage from "./pages/exams/AddMultipleChoice";
import ExamManagementPage from "./pages/exams/ExamManagement";
import CourseListPage from "./pages/course/CourseListPage";
import AddCoursePage from "./pages/course/AddCoursePage";
import UserInformation from "./pages/users/UserInformation";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Buat beforeLoad guard yang cek auth + role */
function requireAuth() {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) {
    throw redirect({ to: '/login', search: { redirect: location.pathname } });
  }
}

function requireRole(...roles: Role[]) {
  return () => {
    requireAuth();
    const { hasRole } = useAuthStore.getState();
    if (!hasRole(...roles)) {
      throw redirect({ to: '/forbidden' });
    }
  };
}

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

// Protected — butuh login + role guard per route
const protectedRoutes = [
  // Root → redirect ke /dashboard
  createRoute({
    getParentRoute: () => authenticatedRoute,
    path: '/',
    beforeLoad: () => { throw redirect({ to: '/dashboard' }); },
    component: DashboardPage,
  }),

  // Dashboard — semua role
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/dashboard', component: DashboardPage }),

  // Forbidden — accessible by authenticated users
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/forbidden', component: ForbiddenPage }),

  // Manajemen Ujian — admin & teacher
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/question-bank', component: QuestionBankPage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/list', component: ExamListPage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/add-new', component: AddNewExamsPage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/add-questions', component: AddQuestionsPage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/add-multiple-choice', component: AddMultipleChoicePage, beforeLoad: requireRole('admin', 'teacher') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/exams/management', component: ExamManagementPage, beforeLoad: requireRole('admin', 'teacher') }),

  // Ujian Saya — student
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available', component: AvailableExamsPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available/$examId', component: DetailExamPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/available/$examId/$testId', component: ViewExamPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/take-test', component: ExamTestPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/result', component: ResultExamPage, beforeLoad: requireRole('student') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/my-exams/history', component: ExamHistoryPage, beforeLoad: requireRole('student') }),

  // Manajemen Pengguna — admin only
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/list', component: UserListPage, beforeLoad: requireRole('admin') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/teachers', component: TeachersPage, beforeLoad: requireRole('admin') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/add', component: UserAddPage, beforeLoad: requireRole('admin') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/edit/$userId', component: UserEditPage, beforeLoad: requireRole('admin') }),
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/users/detail/$userId', component: UserInformation, beforeLoad: requireRole('admin') }),

  // Manajemen Mata Kuliah - admin only
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/course/list', component: CourseListPage, beforeLoad: requireRole('admin') }),
  createRoute({getParentRoute: () => authenticatedRoute, path: '/course/list/add', component: AddCoursePage, beforeLoad: requireRole('admin')}),


  // Laporan — admin & teacher
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/reports', component: ReportsPage, beforeLoad: requireRole('admin', 'teacher') }),

  // Pengaturan — admin only
  createRoute({ getParentRoute: () => authenticatedRoute, path: '/settings', component: SettingsPage, beforeLoad: requireRole('admin') }),
] as const;

// Public — tanpa login (redirect ke / kalau sudah login)
const publicRoutes = [
  createRoute({ getParentRoute: () => publicRoute, path: '/login', component: LoginPage }),
  createRoute({ getParentRoute: () => publicRoute, path: '/register', component: RegisterPage }),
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
