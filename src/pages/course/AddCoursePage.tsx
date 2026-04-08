import { useAuthStore } from "@/stores/auth.store";
import PageHeader from "@/components/shared/PageHeader";
import TextInput from "@/components/shared/Text_input";
import SelectField from "@/components/shared/Select_field";
import Badge from "@/components/shared/Badge";
import RadioButton from "@/components/shared/Radio_button";
import Button from "@/components/shared/Buttons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


export default function AddCoursePage() {
  const user = useAuthStore((s) => s.user);
  const [langganan, setLangganan] = useState("guru");

  return (
    <div className="space-y-6 pb-10">
      <div className="w-full flex">
        <PageHeader title="Tambah Mata Kuliah" />
      </div>

      <div className="w-full border border-white-100 h-auto bg-white-00 p-8 shadow-sm rounded-2xl space-y-6">
        
        {/* Judul & Kode */}
        <div className="space-y-6">
          <TextInput
            label="Judul"
            placeholder="Masukkan judul"
            required
            variant="neutral"
            appearance="outline"
          />
          
          <TextInput
            label="Kode"
            placeholder="Masukkan kode"
            helperText="Hanya huruf (a-z) dan angka (0-9)"
            variant="neutral"
            appearance="outline"
          />
        </div>

        {/* Kategori */}
        <SelectField
          label="Kategori"
          placeholder="Pilih kategori..."
          options={[]}
          onChange={() => {}}
          className="max-w-full"
        />

        {/* Guru (Multi-select style with Badges) */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black-900 ml-1.5">Guru</label>
          <div className="w-full min-h-[45px] p-2 border border-white-200 rounded-[32px] flex flex-wrap gap-2 items-center bg-white-00">
            <Badge variant="neutral" appearance="soft" size="md" className="py-1.5 px-4 border border-black-900 text-black-900">
              John Doe <FontAwesomeIcon icon={faTimes} className="ml-2 cursor-pointer text-[10px]" />
            </Badge>
            <Badge variant="neutral" appearance="soft" size="md" className="py-1.5 px-4 border border-black-900 text-black-900">
              John Doe X <FontAwesomeIcon icon={faTimes} className="ml-2 cursor-pointer text-[10px]" />
            </Badge>
          </div>
        </div>

        {/* Departemen & URL */}
        <div className="grid grid-cols-1 gap-6">
          <TextInput
            label="Departemen"
            placeholder="Masukkan departemen"
            variant="neutral"
          />
          <TextInput
            label="URL Departemen"
            placeholder="Masukkan url departemen"
            variant="neutral"
          />
        </div>

        {/* Bahasa & Templat */}
        <div className="space-y-6">
          <SelectField
            label="Bahasa"
            placeholder="Pilih bahasa..."
            options={[]}
            onChange={() => {}}
            className="max-w-full"
          />
          <SelectField
            label="Templat Mata Kuliah"
            placeholder="Pilih templat mata kuliah..."
            options={[]}
            onChange={() => {}}
            className="max-w-full"
            hintText="Pilih mata kuliah sebagai templat untuk mata kuliah baru ini"
          />
          {/* Checkbox style (Isi dengan konten demo) */}
          <div className="flex items-center gap-2 px-1.5 text-sm text-black-900">
            <input type="checkbox" className="w-4 h-4 rounded border-white-300" />
            <span>Isi dengan konten demo</span>
          </div>
        </div>

        {/* Akses Mata Kuliah */}
        <SelectField
          label="Akses Mata Kuliah"
          placeholder="Pilih akses mata kuliah..."
          options={[]}
          onChange={() => {}}
          className="max-w-full"
        />

        {/* Langganan (Radio Button Row) */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-black-900 ml-1.5">Langganan</label>
          <div className="flex items-center gap-8 px-1.5">
            <RadioButton 
              label="Diizinkan" 
              name="langganan" 
              checked={langganan === 'diizinkan'} 
              onChange={() => setLangganan('diizinkan')}
            />
            <RadioButton 
              label="Fungsi ini hanya tersedia untuk guru" 
              name="langganan" 
              checked={langganan === 'guru'} 
              onChange={() => setLangganan('guru')}
            />
          </div>
        </div>

        {/* Berhenti Berlangganan */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-black-900 ml-1.5">Berhenti Berlangganan</label>
          <div className="flex flex-col gap-3 px-1.5">
            <RadioButton 
              label="Pengguna diperbolehkan berhenti langganan mata kuliah" 
              name="berhenti" 
            />
            <RadioButton 
              label="Pengguna tidak diperbolehkan berhenti langganan mata kuliah" 
              name="berhenti" 
              defaultChecked 
            />
          </div>
        </div>

        {/* Ruang Penyimpanan */}
        <div className="relative">
          <TextInput
            label="Ruang Penyimpanan"
            placeholder="Masukkan jumlah penyimpanan"
            variant="neutral"
            className="pr-12"
          />
          <div className="absolute right-0 top-[34px] h-[45px] w-12 flex items-center justify-center border-l border-white-200 text-sm font-semibold text-white-400">
            MB
          </div>
        </div>

        {/* Mata Kuliah Khusus */}
        <div className="space-y-2">
           <label className="text-sm font-semibold text-black-900 ml-1.5">Mata Kuliah Khusus</label>
           <div className="flex items-center gap-2 px-1.5 text-sm">
             <input type="checkbox" className="w-4 h-4 rounded" />
             <span>Ya</span>
           </div>
        </div>

        {/* Tags */}
        <TextInput
          label="Tags"
          placeholder="Mulai mengetik, lalu klik batang ini untuk memvalidasi tag"
          variant="neutral"
        />

        {/* URL Video */}
        <TextInput
          label="URL Video"
          placeholder="Masukkan url video"
          variant="neutral"
        />

        {/* Submit Button */}
        <div className="pt-4">
          <Button variant="primary" appearance="solid" className="px-10">
            + Buat Mata Kuliah
          </Button>
        </div>
      </div>
    </div>
  );
}