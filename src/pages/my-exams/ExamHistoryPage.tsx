import { useAuthStore } from '@/stores/auth.store';
import { useTranslation } from 'react-i18next';
import { faClockRotateLeft } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function ExamHistoryPage() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('examHistory.title')}
        description={t('examHistory.description', { name: user?.name })}
      />
      <EmptyState
        icon={faClockRotateLeft}
        title={t('examHistory.emptyTitle')}
        description={t('examHistory.emptyDesc')}
      />
    </div>
  );
}
