import { useAuthStore } from '@/stores/auth.store';
import { useTranslation } from 'react-i18next';
import { faChartColumn } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function ReportsPage() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('reports.title')}
        description={t('reports.description', { name: user?.name })}
      />
      <EmptyState
        icon={faChartColumn}
        title={t('reports.emptyTitle')}
        description={t('reports.emptyDesc')}
      />
    </div>
  );
}
