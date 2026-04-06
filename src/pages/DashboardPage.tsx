import { useAuthStore } from '@/stores/auth.store';
import { faChartLine, faClipboardList, faUsers } from '@fortawesome/free-solid-svg-icons';
import Badge from '@/components/shared/Badge';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';

const ROLE_LABELS = { admin: 'Administrator', teacher: 'Guru', student: 'Siswa' } as const;
const ROLE_BADGE_STYLES = {
  admin: { background: 'bg-secondary-50', textColor: 'text-secondary-600', border: 'border-secondary-100' },
  teacher: { background: 'bg-success-50', textColor: 'text-success-700', border: 'border-success-100' },
  student: { background: 'bg-primary-50', textColor: 'text-primary-600', border: 'border-primary-100' },
} as const;
const STAT_ICONS = [faUsers, faClipboardList, faChartLine] as const;

const STATS_BY_ROLE = {
  admin: [
    { label: 'Total Pengguna', value: '256', helperText: 'Naik 12% dibanding bulan lalu' },
    { label: 'Total Ujian', value: '48', helperText: '8 ujian baru siap diterbitkan' },
    { label: 'Ujian Aktif', value: '12', helperText: '3 di antaranya berjalan saat ini' },
  ],
  teacher: [
    { label: 'Ujian Dibuat', value: '15', helperText: '2 draft perlu dipublikasikan' },
    { label: 'Bank Soal', value: '230', helperText: '18 soal baru minggu ini' },
    { label: 'Peserta Aktif', value: '180', helperText: '74 siswa aktif hari ini' },
  ],
  student: [
    { label: 'Ujian Tersedia', value: '5', helperText: '2 ujian berakhir dalam 24 jam' },
    { label: 'Ujian Selesai', value: '8', helperText: '1 hasil baru sudah dipublikasikan' },
    { label: 'Rata-rata Nilai', value: '85', helperText: 'Target kelulusan kelas: 78' },
  ],
} as const;

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const role = user?.role ?? 'student';
  const stats = STATS_BY_ROLE[role];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`Selamat datang kembali, ${user?.name ?? 'User'}!`}
        badge={
          <Badge
            {...ROLE_BADGE_STYLES[role]}
            text={ROLE_LABELS[role]}
            className="uppercase tracking-wide"
          />
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            helperText={stat.helperText}
            icon={STAT_ICONS[index]}
          />
        ))}
      </div>
    </div>
  );
}
