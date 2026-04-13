import { useState, useMemo } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft, 
  faUndo,
  faUserShield
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'sonner';

// Import Dummy Data
import { DUMMY_USERS } from '@/data/admin.data';

import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import SelectField from '@/components/shared/SelectField';
import RadioButton from '@/components/shared/RadioButton';

export default function UserEditPage() {
  const navigate = useNavigate();
  const { userId } = useParams({ from: '/authenticated/users/edit/$userId' });
  const [passwordMode, setPasswordMode] = useState<'auto' | 'manual'>('auto');

  const currentUser = useMemo(() => {
    return DUMMY_USERS.find(user => user.id === userId) || DUMMY_USERS[0];
  }, [userId]);

  const [form, setForm] = useState({
    firstName: currentUser.name.split(' ')[0] ?? '',
    lastName: currentUser.name.split(' ').slice(1).join(' ') ?? '',
    code: currentUser.nim_nip ?? '',
    email: currentUser.email ?? '',
    password: '',
    role: currentUser.role ?? '',
  });

  const updateField = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBack = () => navigate({ to: '/users/list' });

  const handleReset = () => {
    setForm({
      firstName: currentUser.name.split(' ')[0] ?? '',
      lastName: currentUser.name.split(' ').slice(1).join(' ') ?? '',
      code: currentUser.nim_nip ?? '',
      email: currentUser.email ?? '',
      password: '',
      role: currentUser.role ?? '',
    });
    setPasswordMode('auto');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Replace with actual PUT /api/v1/users/:id API call
    toast.info('Fitur ubah pengguna via admin akan segera tersedia.');
    navigate({ to: '/users/list' });
  };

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
      </div>

      <div className="bg-white rounded-4xl p-10 border border-white-100 shadow-sm">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8" onSubmit={handleSubmit}>
          
          <TextInput label="Nama Depan" value={form.firstName} onChange={(e) => updateField('firstName', e.target.value)} required appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Nama Belakang" value={form.lastName} onChange={(e) => updateField('lastName', e.target.value)} appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Kode" value={form.code} onChange={(e) => updateField('code', e.target.value)} appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Email" value={form.email} onChange={(e) => updateField('email', e.target.value)} required appearance="outline" inputClassName="rounded-2xl" />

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
            <TextInput type="password" placeholder="Minimal 8 karakter, huruf besar, kecil, dan angka" disabled={passwordMode === 'auto'} value={form.password} onChange={(e) => updateField('password', e.target.value)} appearance="outline" inputClassName="rounded-2xl" />
          </div>

          <SelectField label="Profil" value={form.role} options={[{ label: 'Admin', value: 'Admin' }, { label: 'Dosen', value: 'Dosen' }, { label: 'Mahasiswa', value: 'Mahasiswa' }]} onChange={(v) => updateField('role', v)} variant="outline" />

          <div className="md:col-span-2 pt-10 flex justify-between items-center border-t border-white-100">
            <button type="button" onClick={handleReset} className="flex items-center gap-2 text-white-400 hover:text-black-900 font-bold text-sm transition-colors">
               <FontAwesomeIcon icon={faUndo} className="text-xs" /> Atur Ulang
            </button>
            <div className="flex gap-4">
               <Button type="button" variant="neutral" appearance="outline" className="px-12 py-3 rounded-full" onClick={handleBack}>Batal</Button>
               <Button type="submit" variant="primary" className="px-12 py-3 rounded-full">Simpan</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}