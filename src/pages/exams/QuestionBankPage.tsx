import { useAuthStore } from '@/stores/auth.store';
import { faClipboardList } from '@fortawesome/free-solid-svg-icons';
import EmptyState from '@/components/shared/EmptyState';
import PageHeader from '@/components/shared/PageHeader';

export default function QuestionBankPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bank Soal"
        description={`Kelola kumpulan soal untuk berbagai ujian, ${user?.name}.`}
      />
      {/* <EmptyState
        icon={faClipboardList}
        title="Bank soal belum diisi"
        description="Nanti halaman ini dipakai untuk menyusun kategori, tingkat kesulitan, dan kumpulan soal yang bisa dipakai lintas ujian."
      /> */}
      <div className="rounded-2xl border border-white-100 bg-white p-8 text-center shadow-sm">
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
          <div className="grid grid-cols-3 gap-4">

            <select className="rounded-lg px-3 py-2 text-sm w-full">
              <option>Pilih sesi ...</option>
            </select>

            <select className="rounded-lg px-3 py-2 text-sm w-full">
              <option>Latihan</option>
            </select>

            <select className="rounded-lg px-3 py-2 text-sm w-full">
              <option>Pilih kategori soal ...</option>
            </select>

            <select className="rounded-lg px-3 py-2 text-sm w-full">
              <option>Seluruh Latihan</option>
            </select>

            <select className="rounded-lg px-3 py-2 text-sm w-full">
              <option>Semua</option>
            </select>

            <select className="rounded-lg px-3 py-2 text-sm w-full">
              <option>Semua</option>
            </select>

            <input type="text" placeholder="Masukkan id" className="rounded-lg px-3 py-2 text-sm w-full" />
            <input type="text" placeholder="Masukkan deskripsi" className="rounded-lg px-3 py-2 text-sm w-full" />

          </div>

          <div className="flex justify-end mt-4 gap-2">
            <button className="text-gray-500">Atur Ulang</button>
            <button className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg">
              Filter
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-blue-50 text-gray-600">
              <tr>
                <th className="p-3 text-left">Soal</th>
                <th>Tipe</th>
                <th>Kategori</th>
                <th>Kesulitan</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t">
                <td className="p-3">
                  In your own words, what does the phrase "B ..."
                </td>
                <td className="text-center">📄</td>
                <td className="text-center">-</td>
                <td className="text-center">1</td>
                <td className="flex gap-2 justify-center py-2">
                  <button className="text-blue-500">✏️</button>
                  <button className="text-red-500">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
