import { useAuthStore } from '@/stores/auth.store';
import { useTranslation } from 'react-i18next';
import { faGear } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function SettingsPage() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('settings.title')}
        description={t('settings.description', { name: user?.name })}
      />
      <EmptyState
        icon={faGear}
        title={t('settings.emptyTitle')}
        description={t('settings.emptyDesc')}
      />
    </div>
  );
}
