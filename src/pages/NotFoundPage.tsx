import { useNavigate } from '@tanstack/react-router';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from '@/components/shared/Buttons';
import { useTranslation } from 'react-i18next';

export default function NotFoundPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <p className="text-6xl font-extrabold text-primary-500">{t('notFound.code')}</p>
      <h1 className="mt-4 text-2xl font-bold text-black-900">{t('notFound.title')}</h1>
      <p className="mt-2 text-sm text-white-500 max-w-sm">
        {t('notFound.description')}
      </p>
      <Button
        type="button"
        className="mt-6"
        leftIcon={<FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />}
        onClick={() => navigate({ to: '/dashboard' })}
      >
        {t('notFound.backToDashboard')}
      </Button>
    </div>
  );
}
