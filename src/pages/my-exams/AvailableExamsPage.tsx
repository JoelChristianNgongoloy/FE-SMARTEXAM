import { useAuthStore } from '@/stores/auth.store';
import { faBookOpen } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function AvailableExamsPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ujian Tersedia"
        description={`Temukan ujian yang bisa kamu ikuti, ${user?.name}.`}
      />
      <EmptyState
        icon={faBookOpen}
        title="Belum ada ujian tersedia"
        description="Saat guru atau admin menerbitkan ujian untuk kelasmu, daftar ujian aktif dan deadline pengerjaan akan tampil di halaman ini."
      />
    </div>
  );
}
