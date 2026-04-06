import { useAuthStore } from '@/stores/auth.store';

export default function QuestionBankPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-black-900">Bank Soal</h1>
        <p className="text-sm text-white-500 mt-1">
          Kelola kumpulan soal untuk berbagai ujian, {user?.name}.
        </p>
      </div>
      <div className="bg-white-00 rounded-xl border border-white-100 p-8 text-center text-white-400">
        Halaman bank soal akan ditampilkan di sini.
      </div>
    </div>
  );
}
