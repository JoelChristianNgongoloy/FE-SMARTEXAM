import { useAuthStore } from '@/stores/auth.store';
import { faChalkboardUser } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function TeachersPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Guru / Pengajar"
        description={`Kelola data guru dan pengajar, ${user?.name}.`}
      />
      <EmptyState
        icon={faChalkboardUser}
        title="Data guru belum tersedia"
        description="Halaman ini akan dipakai untuk mengatur profil pengajar, mata pelajaran, serta distribusi kelas dan tanggung jawabnya."
      />
    </div>
  );
}
