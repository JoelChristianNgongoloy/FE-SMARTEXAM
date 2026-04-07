import { useAuthStore } from '@/stores/auth.store';
import { faClockRotateLeft } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function ExamHistoryPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Riwayat Ujian"
        description={`Lihat riwayat dan hasil ujianmu, ${user?.name}.`}
      />
      <EmptyState
        icon={faClockRotateLeft}
        title="Riwayat ujian masih kosong"
        description="Setelah kamu menyelesaikan ujian, nilai, status kelulusan, dan waktu pengerjaan akan dirangkum di halaman ini."
      />
    </div>
  );
}
