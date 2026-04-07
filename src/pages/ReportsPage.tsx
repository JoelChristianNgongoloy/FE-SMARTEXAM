import { useAuthStore } from '@/stores/auth.store';
import { faChartColumn } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function ReportsPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Laporan"
        description={`Lihat laporan dan statistik ujian, ${user?.name}.`}
      />
      <EmptyState
        icon={faChartColumn}
        title="Laporan siap dibangun"
        description="Halaman ini akan menampilkan tren nilai, partisipasi ujian, dan performa keseluruhan dalam format laporan yang lebih detail."
      />
    </div>
  );
}
