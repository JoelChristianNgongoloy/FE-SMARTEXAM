import { useAuthStore } from '@/stores/auth.store';
import { faGear } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pengaturan"
        description={`Konfigurasi platform SmartExam, ${user?.name}.`}
      />
      <EmptyState
        icon={faGear}
        title="Pengaturan platform akan hadir di sini"
        description="Modul ini nanti dipakai untuk mengelola branding, kebijakan ujian, akses pengguna, dan preferensi sistem secara terpusat."
      />
    </div>
  );
}
