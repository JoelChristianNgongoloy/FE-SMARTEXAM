import { useNavigate } from '@tanstack/react-router';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import Button from '@/components/shared/Buttons';

export default function ForbiddenPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <p className="text-6xl font-extrabold text-error-500">{t('forbidden.code')}</p>
      <h1 className="mt-4 text-2xl font-bold text-black-900">{t('forbidden.title')}</h1>
      <p className="mt-2 text-sm text-white-500 max-w-sm">
        {t('forbidden.description')}
      </p>
      <Button
        type="button"
        className="mt-6"
        leftIcon={<FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />}
        onClick={() => navigate({ to: '/dashboard' })}
      >
        {t('forbidden.backToDashboard')}
      </Button>
    </div>
  );
}
