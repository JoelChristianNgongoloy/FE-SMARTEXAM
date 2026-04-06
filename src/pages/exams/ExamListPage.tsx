import { useAuthStore } from '@/stores/auth.store';
import { faFileLines } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function ExamListPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Daftar Ujian"
        description={`Buat dan kelola jadwal ujian, ${user?.name}.`}
      />
      <EmptyState
        icon={faFileLines}
        title="Daftar ujian akan muncul di sini"
        description="Ketika modul manajemen ujian diaktifkan, halaman ini akan menampilkan status, jadwal, dan aksi cepat untuk setiap ujian."
      />
    </div>
  );
}
