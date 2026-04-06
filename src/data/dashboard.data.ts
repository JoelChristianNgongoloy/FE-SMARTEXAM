import type { Role } from '@/stores/auth.store';
import {
  faUsers,
  faClipboardList,
  faChartLine,
  faFileLines,
  faBookOpen,
  faTrophy,
  faGraduationCap,
  faClock,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

// ---------------------------------------------------------------------------
// Stat cards
// ---------------------------------------------------------------------------

export interface StatItem {
  label: string;
  value: string;
  helperText: string;
  icon: IconDefinition;
  trend?: { value: string; positive: boolean };
}

export const STATS_BY_ROLE: Record<Role, StatItem[]> = {
  admin: [
    { label: 'Total Pengguna', value: '256', helperText: 'Naik 12% dibanding bulan lalu', icon: faUsers, trend: { value: '+12%', positive: true } },
    { label: 'Total Ujian', value: '48', helperText: '8 ujian baru siap diterbitkan', icon: faFileLines, trend: { value: '+8', positive: true } },
    { label: 'Ujian Aktif', value: '12', helperText: '3 di antaranya berjalan saat ini', icon: faClipboardList },
    { label: 'Rata-rata Nilai', value: '78.5', helperText: 'Seluruh platform', icon: faChartLine, trend: { value: '+2.1', positive: true } },
  ],
  teacher: [
    { label: 'Ujian Dibuat', value: '15', helperText: '2 draft perlu dipublikasikan', icon: faFileLines, trend: { value: '+3', positive: true } },
    { label: 'Bank Soal', value: '230', helperText: '18 soal baru minggu ini', icon: faClipboardList, trend: { value: '+18', positive: true } },
    { label: 'Peserta Aktif', value: '180', helperText: '74 siswa aktif hari ini', icon: faUsers },
    { label: 'Rata-rata Nilai Kelas', value: '81.2', helperText: 'Dari 5 ujian terakhir', icon: faChartLine, trend: { value: '+3.4', positive: true } },
  ],
  student: [
    { label: 'Ujian Tersedia', value: '5', helperText: '2 ujian berakhir dalam 24 jam', icon: faBookOpen },
    { label: 'Ujian Selesai', value: '8', helperText: '1 hasil baru sudah dipublikasikan', icon: faTrophy, trend: { value: '+1', positive: true } },
    { label: 'Rata-rata Nilai', value: '85', helperText: 'Target kelulusan kelas: 78', icon: faGraduationCap, trend: { value: '+5', positive: true } },
    { label: 'Waktu Rata-rata', value: '42m', helperText: 'Per pengerjaan ujian', icon: faClock, trend: { value: '-3m', positive: true } },
  ],
};

// ---------------------------------------------------------------------------
// Chart: Exam performance over months
// ---------------------------------------------------------------------------

export interface MonthlyChartPoint {
  month: string;
  nilai: number;
  target: number;
}

export const MONTHLY_PERFORMANCE: Record<Role, MonthlyChartPoint[]> = {
  admin: [
    { month: 'Jan', nilai: 72, target: 75 },
    { month: 'Feb', nilai: 74, target: 75 },
    { month: 'Mar', nilai: 71, target: 75 },
    { month: 'Apr', nilai: 76, target: 75 },
    { month: 'Mei', nilai: 78, target: 75 },
    { month: 'Jun', nilai: 77, target: 75 },
    { month: 'Jul', nilai: 80, target: 78 },
    { month: 'Agu', nilai: 79, target: 78 },
    { month: 'Sep', nilai: 82, target: 78 },
    { month: 'Okt', nilai: 81, target: 78 },
    { month: 'Nov', nilai: 83, target: 78 },
    { month: 'Des', nilai: 78, target: 78 },
  ],
  teacher: [
    { month: 'Jan', nilai: 74, target: 78 },
    { month: 'Feb', nilai: 76, target: 78 },
    { month: 'Mar', nilai: 73, target: 78 },
    { month: 'Apr', nilai: 79, target: 78 },
    { month: 'Mei', nilai: 81, target: 78 },
    { month: 'Jun', nilai: 80, target: 78 },
    { month: 'Jul', nilai: 82, target: 80 },
    { month: 'Agu', nilai: 83, target: 80 },
    { month: 'Sep', nilai: 85, target: 80 },
    { month: 'Okt', nilai: 84, target: 80 },
    { month: 'Nov', nilai: 86, target: 80 },
    { month: 'Des', nilai: 81, target: 80 },
  ],
  student: [
    { month: 'Jan', nilai: 70, target: 78 },
    { month: 'Feb', nilai: 75, target: 78 },
    { month: 'Mar', nilai: 68, target: 78 },
    { month: 'Apr', nilai: 80, target: 78 },
    { month: 'Mei', nilai: 82, target: 78 },
    { month: 'Jun', nilai: 79, target: 78 },
    { month: 'Jul', nilai: 85, target: 78 },
    { month: 'Agu', nilai: 88, target: 78 },
    { month: 'Sep', nilai: 90, target: 78 },
    { month: 'Okt', nilai: 87, target: 78 },
    { month: 'Nov', nilai: 92, target: 78 },
    { month: 'Des', nilai: 85, target: 78 },
  ],
};

// ---------------------------------------------------------------------------
// Chart: Exam category distribution (pie/donut)
// ---------------------------------------------------------------------------

export interface CategorySlice {
  name: string;
  value: number;
  color: string;
}

export const EXAM_CATEGORIES: Record<Role, CategorySlice[]> = {
  admin: [
    { name: 'Matematika', value: 14, color: 'var(--color-primary-500)' },
    { name: 'Bahasa Indonesia', value: 10, color: 'var(--color-secondary-500)' },
    { name: 'IPA', value: 9, color: 'var(--color-success-500)' },
    { name: 'IPS', value: 8, color: 'var(--color-warning-500)' },
    { name: 'Lainnya', value: 7, color: 'var(--color-information-500)' },
  ],
  teacher: [
    { name: 'Matematika', value: 6, color: 'var(--color-primary-500)' },
    { name: 'Fisika', value: 4, color: 'var(--color-secondary-500)' },
    { name: 'Kimia', value: 3, color: 'var(--color-success-500)' },
    { name: 'Biologi', value: 2, color: 'var(--color-warning-500)' },
  ],
  student: [
    { name: 'Lulus', value: 6, color: 'var(--color-success-500)' },
    { name: 'Remidi', value: 1, color: 'var(--color-warning-500)' },
    { name: 'Belum Dinilai', value: 1, color: 'var(--color-white-300)' },
  ],
};

// ---------------------------------------------------------------------------
// Recent activity / upcoming exams table
// ---------------------------------------------------------------------------

export interface ActivityRow {
  id: number;
  title: string;
  subject: string;
  date: string;
  status: 'success' | 'warning' | 'info' | 'error';
  statusLabel: string;
}

export const RECENT_ACTIVITY: Record<Role, ActivityRow[]> = {
  admin: [
    { id: 1, title: 'UTS Matematika Kelas 10', subject: 'Matematika', date: '2 Apr 2026', status: 'success', statusLabel: 'Selesai' },
    { id: 2, title: 'UAS B. Indonesia Kelas 11', subject: 'Bahasa Indonesia', date: '5 Apr 2026', status: 'info', statusLabel: 'Berlangsung' },
    { id: 3, title: 'Quiz IPA Mingguan', subject: 'IPA', date: '6 Apr 2026', status: 'warning', statusLabel: 'Menunggu' },
    { id: 4, title: 'Ujian Praktek Fisika', subject: 'Fisika', date: '8 Apr 2026', status: 'info', statusLabel: 'Terjadwal' },
    { id: 5, title: 'Remedial Kimia Kelas 12', subject: 'Kimia', date: '10 Apr 2026', status: 'error', statusLabel: 'Dibatalkan' },
  ],
  teacher: [
    { id: 1, title: 'UTS Matematika Kelas 10-A', subject: 'Matematika', date: '2 Apr 2026', status: 'success', statusLabel: 'Selesai' },
    { id: 2, title: 'Quiz Trigonometri', subject: 'Matematika', date: '5 Apr 2026', status: 'info', statusLabel: 'Berlangsung' },
    { id: 3, title: 'UAS Fisika Kelas 11', subject: 'Fisika', date: '7 Apr 2026', status: 'warning', statusLabel: 'Draft' },
    { id: 4, title: 'Latihan Soal Integral', subject: 'Matematika', date: '9 Apr 2026', status: 'info', statusLabel: 'Terjadwal' },
    { id: 5, title: 'UTS Kimia Kelas 12', subject: 'Kimia', date: '12 Apr 2026', status: 'warning', statusLabel: 'Draft' },
  ],
  student: [
    { id: 1, title: 'UTS Matematika', subject: 'Matematika', date: '2 Apr 2026', status: 'success', statusLabel: 'Nilai: 92' },
    { id: 2, title: 'Quiz B. Indonesia', subject: 'B. Indonesia', date: '3 Apr 2026', status: 'success', statusLabel: 'Nilai: 88' },
    { id: 3, title: 'UAS Fisika', subject: 'Fisika', date: '5 Apr 2026', status: 'info', statusLabel: 'Berlangsung' },
    { id: 4, title: 'Quiz IPA Mingguan', subject: 'IPA', date: '7 Apr 2026', status: 'warning', statusLabel: 'Belum Mulai' },
    { id: 5, title: 'Latihan Kimia', subject: 'Kimia', date: '10 Apr 2026', status: 'warning', statusLabel: 'Belum Mulai' },
  ],
};

// ---------------------------------------------------------------------------
// Top students / leaderboard (admin & teacher)
// ---------------------------------------------------------------------------

export interface LeaderboardRow {
  rank: number;
  name: string;
  score: number;
  exams: number;
}

export const LEADERBOARD: LeaderboardRow[] = [
  { rank: 1, name: 'Siti Nurhaliza', score: 95, exams: 8 },
  { rank: 2, name: 'Budi Santoso', score: 92, exams: 8 },
  { rank: 3, name: 'Ayu Lestari', score: 90, exams: 7 },
  { rank: 4, name: 'Rafi Ahmad', score: 88, exams: 8 },
  { rank: 5, name: 'Dewi Putri', score: 87, exams: 7 },
];

// ---------------------------------------------------------------------------
// Labels & styles
// ---------------------------------------------------------------------------

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Administrator',
  teacher: 'Guru',
  student: 'Siswa',
};

export const ROLE_BADGE_STYLES: Record<Role, { background: string; textColor: string; border: string }> = {
  admin: { background: 'bg-secondary-50', textColor: 'text-secondary-600', border: 'border-secondary-100' },
  teacher: { background: 'bg-success-50', textColor: 'text-success-700', border: 'border-success-100' },
  student: { background: 'bg-primary-50', textColor: 'text-primary-600', border: 'border-primary-100' },
};

export const STATUS_STYLES: Record<string, string> = {
  success: 'bg-success-50 text-success-700 border-success-200',
  warning: 'bg-warning-50 text-warning-700 border-warning-200',
  info: 'bg-information-50 text-information-700 border-information-200',
  error: 'bg-error-50 text-error-700 border-error-200',
};
