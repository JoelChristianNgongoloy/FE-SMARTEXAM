import { useAuthStore } from '@/stores/auth.store';
import { faUsers } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function UserListPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Daftar Pengguna"
        description={`Kelola semua pengguna platform, ${user?.name}.`}
      />
      <EmptyState
        icon={faUsers}
        title="Data pengguna belum dimuat"
        description="Daftar akun admin, guru, dan siswa nantinya bisa difilter, dicari, dan dikelola langsung dari halaman ini."
      />
    </div>
  );
}
