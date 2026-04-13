import { useNavigate } from '@tanstack/react-router';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from '@/components/shared/Buttons';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <p className="text-6xl font-extrabold text-primary-500">404</p>
      <h1 className="mt-4 text-2xl font-bold text-black-900">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-white-500 max-w-sm">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Button
        type="button"
        className="mt-6"
        leftIcon={<FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />}
        onClick={() => navigate({ to: '/dashboard' })}
      >
        Kembali ke Dashboard
      </Button>
    </div>
  );
}
