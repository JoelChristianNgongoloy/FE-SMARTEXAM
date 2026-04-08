import { useState, useMemo } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft, 
  faPlus,
  faUndo,
  faUserShield
} from '@fortawesome/free-solid-svg-icons';

// Import Dummy Data
import { DUMMY_USERS } from '@/data/admin.data';

import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/Text_input';
import SelectField from '@/components/shared/Select_field';
import RadioButton from '@/components/shared/Radio_button';

export default function UserEditPage() {
  const navigate = useNavigate();
  const { userId } = useParams({ from: '/authenticated/users/edit/$userId' });
  const [passwordMode, setPasswordMode] = useState<'auto' | 'manual'>('auto');

  // Cari data user berdasarkan ID dari data dummy
  const currentUser = useMemo(() => {
    return DUMMY_USERS.find(user => user.id === userId) || DUMMY_USERS[0];
  }, [userId]);

  const handleBack = () => navigate({ to: '/users/list' });

  const notificationOptions = [
    { label: 'Segera', value: 'immediate' },
    { label: 'Harian', value: 'daily' },
    { label: 'Mingguan', value: 'weekly' },
  ];

  return (
    <div className="space-y-8 p-6 bg-gray-50 min-h-screen font-sans">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={handleBack} className="w-10 h-10 rounded-full bg-white border border-white-100 flex items-center justify-center shadow-sm">
            <FontAwesomeIcon icon={faArrowLeft} className="text-white-400" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Ubah Pengguna</h1>
            <p className="text-xs text-primary-500 font-bold uppercase tracking-widest">ID: {currentUser.id}</p>
          </div>
        </div>
        <Button variant="primary" leftIcon={<FontAwesomeIcon icon={faPlus} className="text-xs" />} onClick={handleBack} className="px-8 py-3 rounded-full">
          Perbarui Data
        </Button>
      </div>

      <div className="bg-white rounded-4xl p-10 border border-white-100 shadow-sm">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8" onSubmit={(e) => e.preventDefault()}>
          
          <TextInput label="Nama Depan" defaultValue={currentUser.name.split(' ')[0]} required appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Nama Belakang" defaultValue={currentUser.name.split(' ')[1] || ''} required appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Kode" defaultValue={currentUser.nim_nip} appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Email" defaultValue={currentUser.email} required appearance="outline" inputClassName="rounded-2xl" />

          <div className="md:col-span-2 p-6 bg-primary-50 rounded-2xl border border-primary-100 flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white-00 shadow-md">
                <FontAwesomeIcon icon={faUserShield} />
             </div>
             <div>
                <h4 className="font-bold text-black-900">Keamanan Akun</h4>
                <p className="text-xs text-white-500">Gunakan bagian ini hanya jika Anda ingin mereset kata sandi pengguna.</p>
             </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-sm font-semibold text-gray-900">Kata Sandi Baru</label>
            <div className="flex items-center gap-6 mb-1">
              <RadioButton label="Otomatis" name="pw_mode" checked={passwordMode === 'auto'} onChange={() => setPasswordMode('auto')} />
              <RadioButton label="Manual" name="pw_mode" checked={passwordMode === 'manual'} onChange={() => setPasswordMode('manual')} />
            </div>
            <TextInput type="password" placeholder="••••••••" disabled={passwordMode === 'auto'} appearance="outline" inputClassName="rounded-2xl" />
          </div>

          <SelectField label="Profil" value={currentUser.role} options={[{ label: 'Dosen', value: 'Dosen' }, { label: 'Mahasiswa', value: 'Mahasiswa' }]} onChange={() => {}} variant="outline" />

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-6 border-t border-white-100">
            <SelectField label="Notifikasi Undangan" options={notificationOptions} onChange={() => {}} variant="outline" />
            <TextInput label="URL Google Calendar" appearance="outline" inputClassName="rounded-2xl" />
          </div>

          <div className="md:col-span-2 pt-10 flex justify-between items-center border-t border-white-100">
            <button className="flex items-center gap-2 text-white-400 hover:text-black-900 font-bold text-sm transition-colors">
               <FontAwesomeIcon icon={faUndo} className="text-xs" /> Atur Ulang
            </button>
            <div className="flex gap-4">
               <Button variant="neutral" appearance="outline" className="px-12 py-3 rounded-full" onClick={handleBack}>Batal</Button>
               <Button variant="primary" className="px-12 py-3 rounded-full" onClick={handleBack}>Simpan</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}