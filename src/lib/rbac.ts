import type { Role } from '@/stores/auth.store';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faHouse,
  faUsers,
  faChalkboardUser,
  faFileLines,
  faChartColumn,
  faGear,
  faClipboardList,
  faBookOpen,
  faTrophy,
  faLayerGroup,
  faPlus,
  faQuestionCircle,
  faDatabase,
  faPieChart,
} from '@fortawesome/free-solid-svg-icons';

// ---------------------------------------------------------------------------
// Dummy Credentials
// ---------------------------------------------------------------------------

export interface MockCredential {
  email: string;
  password: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: Role;
  };
  token: string;
}

export const MOCK_CREDENTIALS: MockCredential[] = [
  {
    email: 'admin@smartexam.com',
    password: 'admin123',
    user: { id: '1', name: 'Super Admin', email: 'admin@smartexam.com', role: 'admin' },
    token: 'mock-jwt-admin',
  },
  {
    email: 'teacher@smartexam.com',
    password: 'teacher123',
    user: { id: '2', name: 'Budi Santoso', email: 'teacher@smartexam.com', role: 'teacher' },
    token: 'mock-jwt-teacher',
  },
  {
    email: 'student@smartexam.com',
    password: 'student123',
    user: { id: '3', name: 'Siti Nurhaliza', email: 'student@smartexam.com', role: 'student' },
    token: 'mock-jwt-student',
  },
];

export function authenticateUser(email: string, password: string): MockCredential | null {
  return MOCK_CREDENTIALS.find((c) => c.email === email && c.password === password) ?? null;
}

// ---------------------------------------------------------------------------
// Sidebar Menu Config
// ---------------------------------------------------------------------------

export interface MenuItem {
  label: string;
  path: string;
  icon: IconDefinition;
  roles: Role[];
}

export interface MenuGroup {
  label: string;
  icon: IconDefinition;
  roles: Role[];
  children: MenuItem[];
}

export type SidebarItem = MenuItem | MenuGroup;

export function isMenuGroup(item: SidebarItem): item is MenuGroup {
  return 'children' in item;
}

export const SIDEBAR_MENU: SidebarItem[] = [
  // ── Dashboard — semua role ─────────────────────────────
  { label: 'Dashboard', path: '/dashboard', icon: faHouse, roles: ['admin', 'teacher', 'student'] },

  // ── Manajemen Ujian — admin & teacher ──────────────────
  {
    label: 'Manajemen Ujian',
    icon: faFileLines,
    roles: ['admin', 'teacher'],
    children: [
      { label: 'Bank Soal', path: '/exams/question-bank', icon: faClipboardList, roles: ['admin', 'teacher'] },
    ],
  },

  // ── Mata Kuliah — admin & teacher ──────────────────

   {
    label: 'Mata Kuliah',
    icon: faBookOpen,
    roles: ['admin', 'teacher'],
    children: [
      { label: 'Daftar Ujian', path: '/exams/list', icon: faFileLines, roles: ['admin', 'teacher'] },
      { label: 'Katalog', path: '', icon: faFileLines, roles: ['admin', 'teacher'] },
    ],
  },

   // ── Pengelolaan — admin & teacher ──────────────────

   {
    label: 'Pengelolaan',
    icon: faDatabase,
    roles: ['admin', 'teacher'],
    children: [
      { label: 'Buat Mata Kuliah', path: '/exams/add-new', icon: faFileLines, roles: ['admin', 'teacher'] },
      { label: 'Kelola Sesi', path: '', icon: faFileLines, roles: ['admin', 'teacher'] },
    ],
  },

     // ── Aktivitas — admin & teacher ──────────────────

   {
    label: 'Aktivitas',
    icon: faPieChart,
    roles: ['admin', 'teacher'],
    children: [
      { label: 'Terakhir Dikunjungi', path: '', icon: faFileLines, roles: ['admin', 'teacher'] },
      { label: 'Riwayat Aktivitas', path: '', icon: faFileLines, roles: ['admin', 'teacher'] },
      { label: 'Laporan Aktivitas', path: '', icon: faFileLines, roles: ['admin', 'teacher'] },
    ],
  },


  // ── Ujian Saya — student ───────────────────────────────
  {
    label: 'Ujian Saya',
    icon: faBookOpen,
    roles: ['student'],
    children: [
      { label: 'Ujian Tersedia', path: '/my-exams/available', icon: faClipboardList, roles: ['student'] },
      { label: 'Riwayat Ujian', path: '/my-exams/history', icon: faTrophy, roles: ['student'] },
    ],
  },

  // ── Manajemen Pengguna — admin only ────────────────────
  {
    label: 'Manajemen Pengguna',
    icon: faUsers,
    roles: ['admin'],
    children: [
      { label: 'Daftar Pengguna', path: '/users/list', icon: faUsers, roles: ['admin'] },
      { label: 'Guru / Pengajar', path: '/users/teachers', icon: faChalkboardUser, roles: ['admin'] },
    ],
  },

  // ── Manajemen Mata Kuliah - admin only ────────────────────
  {
    label: 'Manajemen Mata Kuliah',
    icon: faUsers,
    roles: ['admin'],
    children: [
      {label: 'Daftar Mata Kuliah', path: '/course/list', icon: faUsers, roles: ['admin']},
      {label: 'Kategori Mata Kuliah', path: '/', icon: faUsers, roles: ['admin']},
    ]
  },

  // ── Laporan — admin & teacher ──────────────────────────
  { label: 'Laporan', path: '/reports', icon: faChartColumn, roles: ['admin', 'teacher'] },

  // ── Pengaturan — admin only ────────────────────────────
  { label: 'Pengaturan', path: '/settings', icon: faGear, roles: ['admin'] },
];

// ---------------------------------------------------------------------------
// Route → Role mapping (digunakan oleh router guard)
// ---------------------------------------------------------------------------

export interface RoutePermission {
  path: string;
  roles: Role[];
}

export const ROUTE_PERMISSIONS: RoutePermission[] = [
  // Dashboard — semua
  { path: '/dashboard', roles: ['admin', 'teacher', 'student'] },

  // Manajemen Ujian
  { path: '/exams/question-bank', roles: ['admin', 'teacher'] },
  { path: '/exams/list', roles: ['admin', 'teacher'] },
  { path: '/exams/add-new', roles: ['admin', 'teacher'] },
  { path: '/exams/add-questions', roles: ['admin', 'teacher'] },
  { path: '/exams/add-multiple-choice', roles: ['admin', 'teacher'] },
  { path: '/exams/management', roles: ['admin', 'teacher'] },

  // Ujian Saya (student)
  { path: '/my-exams/available', roles: ['student'] },
  { path: '/my-exams/available/$examId', roles: ['student'] },
  { path: '/my-exams/available/$examId/$testId', roles: ['student'] },
  { path: '/my-exams/take-test', roles: ['student'] },
  { path: '/my-exams/result', roles: ['student'] },
  { path: '/my-exams/history', roles: ['student'] },

  // Manajemen Pengguna
  { path: '/users/list', roles: ['admin'] },
  { path: '/users/teachers', roles: ['admin'] },
  { path: '/users/add', roles: ['admin'] },
  { path: '/users/edit/$userId', roles: ['admin'] },
  { path: '/users/detail/$userId', roles: ['admin'] },

  // Manajemen Mata Kuliah
  { path: '/course/list', roles: ['admin'] },
  { path: '/course/list/add', roles: ['admin'] },
  // Laporan
  { path: '/reports', roles: ['admin', 'teacher'] },

  // Pengaturan
  { path: '/settings', roles: ['admin'] },
];

/**
 * Cek apakah role tertentu boleh akses path.
 * Jika path tidak ada di daftar, default: denied.
 */
export function canAccess(role: Role | undefined, path: string): boolean {
  if (!role) return false;
  const perm = ROUTE_PERMISSIONS.find((r) => r.path === path);
  if (!perm) return false;
  return perm.roles.includes(role);
}
