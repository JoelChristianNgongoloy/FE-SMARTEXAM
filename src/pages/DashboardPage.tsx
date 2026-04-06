import { useAuthStore } from '@/stores/auth.store';

const ROLE_LABELS = { admin: 'Administrator', teacher: 'Guru', student: 'Siswa' } as const;

const STATS_BY_ROLE = {
  admin: [
    { label: 'Total Pengguna', value: '256' },
    { label: 'Total Ujian', value: '48' },
    { label: 'Ujian Aktif', value: '12' },
  ],
  teacher: [
    { label: 'Ujian Dibuat', value: '15' },
    { label: 'Bank Soal', value: '230' },
    { label: 'Peserta Aktif', value: '180' },
  ],
  student: [
    { label: 'Ujian Tersedia', value: '5' },
    { label: 'Ujian Selesai', value: '8' },
    { label: 'Rata-rata Nilai', value: '85' },
  ],
} as const;

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const role = user?.role ?? 'student';
  const stats = STATS_BY_ROLE[role];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-black-900">Dashboard</h1>
        <p className="text-sm text-white-500 mt-1">
          Selamat datang kembali, {user?.name ?? 'User'}!
          <span className="ml-2 inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide bg-primary-50 text-primary-600">
            {ROLE_LABELS[role]}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white-00 rounded-xl border border-white-100 p-6 shadow-sm"
          >
            <p className="text-sm text-white-500">{stat.label}</p>
            <p className="text-3xl font-bold text-black-900 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
