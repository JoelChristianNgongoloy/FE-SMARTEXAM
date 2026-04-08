import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowLeft, 
  faPlus, 
  faCircleCheck, 
  faTriangleExclamation 
} from '@fortawesome/free-solid-svg-icons';

import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/Text_input';
import SelectField from '@/components/shared/Select_field';
import RadioButton from '@/components/shared/Radio_button';

export default function UserAddPage() {
  const navigate = useNavigate();
  const [passwordMode, setPasswordMode] = useState<'auto' | 'manual'>('auto');

  const notificationOptions = [
    { label: 'Segera', value: 'immediate' },
    { label: 'Harian', value: 'daily' },
    { label: 'Mingguan', value: 'weekly' },
    { label: 'Jangan pernah', value: 'never' },
  ];

  const timezoneOptions = [
  { label: '(GMT+07:00) Jakarta, Bangkok, Hanoi', value: 'Asia/Jakarta' },
  { label: '(GMT+08:00) Makassar, Singapore, Taipei', value: 'Asia/Makassar' },
  { label: '(GMT+09:00) Jayapura, Tokyo, Seoul', value: 'Asia/Jayapura' },
  { label: '(GMT+00:00) Casablanca, Monrovia, Reykjavik', value: 'Africa/Casablanca' },
  { label: '(GMT+00:00) Greenwich Mean Time : Dublin, London', value: 'Europe/London' },
  { label: '(GMT+01:00) Amsterdam, Berlin, Rome, Paris', value: 'Europe/Paris' },
  { label: '(GMT+03:00) Moscow, St. Petersburg, Volgograd', value: 'Europe/Moscow' },
  { label: '(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi', value: 'Asia/Kolkata' },
  { label: '(GMT+08:00) Beijing, Chongqing, Hong Kong', value: 'Asia/Hong_Kong' },
  { label: '(GMT+09:30) Adelaide, Darwin', value: 'Australia/Adelaide' },
  { label: '(GMT+10:00) Canberra, Melbourne, Sydney', value: 'Australia/Sydney' },
  { label: '(GMT-05:00) Eastern Time (US & Canada)', value: 'America/New_York' },
  { label: '(GMT-08:00) Pacific Time (US & Canada)', value: 'America/Los_Angeles' },
];

  return (
    <div className="space-y-8 p-6 bg-gray-50 min-h-screen font-sans">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate({ to: '/users/list' })} 
          className="w-10 h-10 rounded-full bg-white border border-white-100 flex items-center justify-center hover:bg-gray-50 transition-all shadow-sm"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-white-400" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Tambah Pengguna</h1>
      </div>

      <div className="bg-white rounded-4xl p-10 border border-white-100 shadow-sm">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8" onSubmit={(e) => e.preventDefault()}>
          <TextInput label="Nama Depan" placeholder="Masukkan nama depan" required appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Nama Belakang" placeholder="Masukkan nama belakang" required appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Kode" placeholder="Masukkan kode" appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Email" placeholder="Masukkan email" required appearance="outline" inputClassName="rounded-2xl" />
          <TextInput label="Nomor Telepon" placeholder="Masukkan nomor telepon" appearance="outline" inputClassName="rounded-2xl" />
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-900">Gambar</label>
            <div className="relative flex items-center group">
              <input type="text" placeholder="Upload your document" className="w-full pl-4 pr-24 py-3 rounded-2xl border border-white-200 focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all text-sm placeholder:text-white-400" />
              <button className="absolute right-0 h-full px-6 text-primary-500 font-bold text-sm border-l border-white-100 hover:bg-primary-50 transition-colors rounded-r-2xl">Upload</button>
            </div>
            <p className="text-[11px] text-white-400 ml-1">Supported formats: PDF, DOC, DOCX (Max. 100MB)</p>
          </div>

          <TextInput label="Nama Pengguna" placeholder="Masukkan nama pengguna" required appearance="outline" inputClassName="rounded-2xl" />

          <div className="flex flex-col gap-3">
            <label className="text-sm font-semibold text-gray-900">Kata Sandi <span className="text-error-500">*</span></label>
            <div className="flex items-center gap-6 mb-1">
              <RadioButton label="Buat secara otomatis" name="pw_mode" checked={passwordMode === 'auto'} onChange={() => setPasswordMode('auto')} />
              <RadioButton label="Masukkan manual" name="pw_mode" checked={passwordMode === 'manual'} onChange={() => setPasswordMode('manual')} />
            </div>
            <TextInput type="password" placeholder="Masukkan kata sandi" disabled={passwordMode === 'auto'} appearance="outline" inputClassName="rounded-2xl disabled:bg-gray-50" />
            <div className="space-y-1.5 mt-1 ml-1">
              <div className="flex items-center gap-2 text-[11px] text-success-500 font-medium"><FontAwesomeIcon icon={faCircleCheck} className="text-[10px]" /> Minimal 5 karakter</div>
              <div className="flex items-center gap-2 text-[11px] text-error-500 font-medium"><FontAwesomeIcon icon={faTriangleExclamation} className="text-[10px]" /> Minimal 2 karakter angka</div>
              <div className="flex items-center gap-2 text-[11px] text-error-500 font-medium"><FontAwesomeIcon icon={faTriangleExclamation} className="text-[10px]" /> Minimal 1 karakter Spesial</div> 
            </div>
          </div>

          <SelectField label="Profil" placeholder="Pilih profil..." options={[]} onChange={() => {}} variant="outline" />
          <SelectField label="Bahasa" placeholder="Pilih bahasa..." options={[]} onChange={() => {}} variant="outline" />

          <div className="flex flex-col gap-3">
            <label className="text-sm font-semibold text-gray-900">Kirim Email Ke Pengguna Barul</label>
            <div className="flex items-center gap-8">
              <RadioButton label="Ya" name="send_email" />
              <RadioButton label="Tidak" name="send_email" defaultChecked />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-sm font-semibold text-gray-900">Tanggal Kedaluwarsa <span className="text-error-500">*</span></label>
            <div className="flex items-center gap-6 mb-1">
              <RadioButton label="Tidak pernah kedaluwarsa" />
              <RadioButton label="Aktif" name="expiry_status" defaultChecked />
            </div>
            <TextInput type="password" placeholder="Masukkan kata sandi" disabled={passwordMode === 'auto'} appearance="outline" inputClassName="rounded-2xl disabled:bg-gray-50" />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-sm font-semibold text-gray-900">Akun</label>
            <div className="flex items-center gap-8">
              <RadioButton label="Aktif" name="account_status" defaultChecked />
              <RadioButton label="Tidak Aktif" name="account_status" />
            </div>
          </div>

          <TextInput label="Legal" placeholder="Masukkan" required appearance="outline" inputClassName="rounded-2xl" />

          <TextInput label="Anda sudah berhasil masuk" placeholder="Masukkan" required appearance="outline" inputClassName="rounded-2xl" />

          <TextInput label="Tipe skrip pembaruan" placeholder="Masukkan tipe skrip pembaruan" required appearance="outline" inputClassName="rounded-2xl" />

          <TextInput label="Tags" placeholder="Mulai mengetik, lalu klik batang ini untuk memvalidasi tag" required appearance="outline" inputClassName="rounded-2xl" />

          <TextInput label="RRS" placeholder="Masukkan RRS" required appearance="outline" inputClassName="rounded-2xl" />

          <TextInput label="Dashboard" placeholder="Masukkan" required appearance="outline" inputClassName="rounded-2xl" />

          <SelectField label="Zona Waktu" options={timezoneOptions} onChange={() => {}} variant="outline" />

          <SelectField label="Beri tahu melalui email jika ada undangan baru yang diterima"  placeholder="Pilih Pemberitahuan. . . " options={notificationOptions} onChange={() => {}} variant="outline" />
          
          <SelectField label="Beri tahu melalui email jika ada pesan pribadi baru yang diterima"  placeholder="Pilih Pemberitahuan. . . " options={notificationOptions} onChange={() => {}} variant="outline" />

          <SelectField label="Beri tahu melalui email jika ada pesan baru yang diterima di grup"  placeholder="Pilih Pemberitahuan. . . " options={notificationOptions} onChange={() => {}} variant="outline" />
          
          <TextInput label="Status Obrolan Pengguna" placeholder="Masukkan status obrolan pengguna" required appearance="outline" inputClassName="rounded-2xl" />

          <TextInput label="URL Google Calendar" placeholder="Masukkan URL Google Calendar" required appearance="outline" inputClassName="rounded-2xl" />
          
          <TextInput label="Akun terkunci sampai" placeholder="Masukkan" required appearance="outline" inputClassName="rounded-2xl" />

          <TextInput label="Skype" placeholder="Masukkan Skype" required appearance="outline" inputClassName="rounded-2xl" />
          
          <TextInput label="URL LinkedIn" placeholder="Masukkan ProfilURL LinkedIn" required appearance="outline" inputClassName="rounded-2xl" />

          <div className="md:col-span-2 pt-10 flex gap-4 border-t border-white-100">
             <Button variant="primary" className="px-10 py-3 rounded-full" onClick={() => navigate({ to: '/users/list' })} leftIcon={<FontAwesomeIcon icon={faPlus} className="text-xs" />}>Simpan</Button>
             <Button variant="primary" className="px-10 py-3 rounded-full" onClick={() => navigate({ to: '/users/list' })} leftIcon={<FontAwesomeIcon icon={faPlus} className="text-xs" />}>Simpan dan Tambah Baru</Button>
          </div>
        </form>
      </div>
    </div>
  );
}