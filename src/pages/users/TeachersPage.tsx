import { useAuthStore } from '@/stores/auth.store';
import { useTranslation } from 'react-i18next';
import { faChalkboardUser } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function TeachersPage() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('teachers.title')}
        description={t('teachers.description', { name: user?.name })}
      />
      <EmptyState
        icon={faChalkboardUser}
        title={t('teachers.emptyTitle')}
        description={t('teachers.emptyDesc')}
      />
    </div>
  );
}
