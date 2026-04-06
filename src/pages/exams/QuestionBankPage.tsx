import { useAuthStore } from '@/stores/auth.store';
import { faClipboardList } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function QuestionBankPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bank Soal"
        description={`Kelola kumpulan soal untuk berbagai ujian, ${user?.name}.`}
      />
      <EmptyState
        icon={faClipboardList}
        title="Bank soal belum diisi"
        description="Nanti halaman ini dipakai untuk menyusun kategori, tingkat kesulitan, dan kumpulan soal yang bisa dipakai lintas ujian."
      />
    </div>
  );
}
