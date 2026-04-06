import { Link } from '@tanstack/react-router';

export default function ForbiddenPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <p className="text-6xl font-extrabold text-error-500">403</p>
      <h1 className="mt-4 text-2xl font-bold text-black-900">Akses Ditolak</h1>
      <p className="mt-2 text-sm text-white-500 max-w-sm">
        Anda tidak memiliki izin untuk mengakses halaman ini. Hubungi Administrator jika ini adalah kesalahan.
      </p>
      <Link to="/dashboard" className="mt-6 inline-flex items-center px-5 py-2.5 rounded-full bg-primary-500 text-white-00 text-sm font-semibold hover:bg-primary-600 transition-colors">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}
