import { useAuthStore } from '@/stores/auth.store';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-black-900">Dashboard</h1>
        <p className="text-sm text-white-500 mt-1">
          Selamat datang kembali, {user?.name ?? 'User'}!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Kursus', value: '12' },
          { label: 'Sedang Berlangsung', value: '4' },
          { label: 'Selesai', value: '8' },
        ].map((stat) => (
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
