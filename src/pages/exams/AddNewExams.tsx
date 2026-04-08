import { useState, type ChangeEvent } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSlidersH } from '@fortawesome/free-solid-svg-icons';
import PageHeader from '@/components/shared/PageHeader';
import TextInput from '@/components/shared/Text_input';
import SelectField from '@/components/shared/Select_field';
import RadioButton from '@/components/shared/Radio_button';
import Checkbox from '@/components/shared/Check_box';
import RichTextEditor from '@/components/shared/Rich_text_editor';
import Button from '@/components/shared/Buttons';

// ============================================================================
// FORM DATA & STATE
// ============================================================================

interface AddExamForm {
  name: string;
  description: string;
  feedback: string;
  showScore: string;
  questionsPerPage: string;
  questionSelectionType: string;
  shuffleAnswers: boolean;
  showQuestionCategory: boolean;
  hideQuestionTitle: boolean;
  maxAttempts: string;
  enableStartTime: boolean;
  enableEndTime: boolean;
  saveNegativeScores: boolean;
  saveCorrectAnswers: boolean;
  checkAnswers: boolean;
  enableTimeControl: boolean;
  passPercentage: string;
  endMessage: string;
  updateLearningPath: boolean;
}

const initialFormState: AddExamForm = {
  name: '',
  description: '',
  feedback: '',
  showScore: '',
  questionsPerPage: 'one',
  questionSelectionType: '',
  shuffleAnswers: false,
  showQuestionCategory: false,
  hideQuestionTitle: false,
  maxAttempts: '',
  enableStartTime: false,
  enableEndTime: false,
  saveNegativeScores: false,
  saveCorrectAnswers: false,
  checkAnswers: false,
  enableTimeControl: false,
  passPercentage: '',
  endMessage: '',
  updateLearningPath: false,
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function AddNewExamsPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<AddExamForm>(initialFormState);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSelectChange = (fieldName: string) => (value: string | number) => {
    setForm((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const handleRadioChange = (fieldName: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const handleCheckboxChange = (fieldName: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      [fieldName]: checked,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Tambah Latihan"
        description="Atur konfigurasi dan pengaturan untuk latihan baru Anda."
      />

      {/* Main Form Card */}
      <div className="rounded-2xl border border-white-200 bg-white-00 p-6 space-y-6">
        {/* Nama Latihan */}
        <div>
          <label className="block text-sm font-semibold text-black-900 mb-3">
            Nama Latihan <span className="text-error-500">*</span>
          </label>
          <div className="flex gap-2">
            <div className="flex-1">
              <TextInput
                name="name"
                placeholder="Masukkan judul latihan"
                value={form.name}
                onChange={handleInputChange}
                appearance="outline"
              />
            </div>
            <button className="w-11 h-11 rounded-full bg-primary-50 text-primary-500 hover:bg-primary-100 transition-colors flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faSlidersH} size="sm" />
            </button>
          </div>
        </div>

        {/* Deskripsi Latihan */}
        <div>
          <RichTextEditor
            label="Deskripsi Latihan"
            placeholder="Masukkan deskripsi latihan..."
            value={form.description}
            onChange={(val) => setForm((prev) => ({ ...prev, description: val }))}
            maxLength={5000}
          />
        </div>

        {/* Select Fields */}
        <div className="space-y-5">
          {/* Umpan Balik */}
          <SelectField
            label="Umpan Balik"
            placeholder="Pilih opsi umpan balik..."
            options={[
              { label: 'Tidak ada', value: 'none' },
              { label: 'Tampilkan jawaban yang benar', value: 'correct_answers' },
              { label: 'Tampilkan detail umpan balik', value: 'detailed_feedback' },
            ]}
            value={form.feedback}
            onChange={handleSelectChange('feedback')}
          />

          {/* Tampilkan Nilai Kepada Siswa */}
          <SelectField
            label="Tampilkan Nilai Kepada Siswa"
            placeholder="Pilih opsi penampilan nilai..."
            options={[
              { label: 'Tanpa nilai', value: 'no_score' },
              { label: 'Nilai saja', value: 'score_only' },
              { label: 'Nilai dan persentase', value: 'score_percentage' },
            ]}
            value={form.showScore}
            onChange={handleSelectChange('showScore')}
          />

          {/* Pertanyaan per Halaman */}
          <div>
            <label className="block text-sm font-semibold text-black-900 mb-3">
              Pertanyaan per Halaman
            </label>
            <div className="flex gap-6">
              <RadioButton
                name="questionsPerPage"
                value="specific"
                label="Pada Halaman Khusus"
                checked={form.questionsPerPage === 'specific'}
                onChange={() => handleRadioChange('questionsPerPage', 'specific')}
              />
              <RadioButton
                name="questionsPerPage"
                value="one"
                label="Satu Pertanyaan per Halaman"
                checked={form.questionsPerPage === 'one'}
                onChange={() => handleRadioChange('questionsPerPage', 'one')}
              />
            </div>
          </div>

          {/* Jenis Pemilihan Soal */}
          <SelectField
            label="Jenis Pemilihan Soal"
            placeholder="Pilih jenis pemilihan soal..."
            options={[
              { label: 'Acak dari bank soal', value: 'random_bank' },
              { label: 'Urutan dari bank soal', value: 'ordered_bank' },
              { label: 'Soal spesifik', value: 'specific_questions' },
            ]}
            value={form.questionSelectionType}
            onChange={handleSelectChange('questionSelectionType')}
          />

          {/* Toggle-like Radio Options */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-black-900 mb-3">
                Acak Jawaban
              </label>
              <div className="flex gap-6">
                <RadioButton
                  name="shuffleAnswers"
                  value="yes"
                  label="Ya"
                  checked={form.shuffleAnswers}
                  onChange={() => handleCheckboxChange('shuffleAnswers', true)}
                />
                <RadioButton
                  name="shuffleAnswers"
                  value="no"
                  label="Tidak"
                  checked={!form.shuffleAnswers}
                  onChange={() => handleCheckboxChange('shuffleAnswers', false)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-black-900 mb-3">
                Tampilkan Kategori Pertanyaan
              </label>
              <div className="flex gap-6">
                <RadioButton
                  name="showCategory"
                  value="yes"
                  label="Ya"
                  checked={form.showQuestionCategory}
                  onChange={() => handleCheckboxChange('showQuestionCategory', true)}
                />
                <RadioButton
                  name="showCategory"
                  value="no"
                  label="Tidak"
                  checked={!form.showQuestionCategory}
                  onChange={() => handleCheckboxChange('showQuestionCategory', false)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-black-900 mb-3">
                Sembunyikan Judul Pertanyaan
              </label>
              <div className="flex gap-6">
                <RadioButton
                  name="hideTitle"
                  value="yes"
                  label="Ya"
                  checked={form.hideQuestionTitle}
                  onChange={() => handleCheckboxChange('hideQuestionTitle', true)}
                />
                <RadioButton
                  name="hideTitle"
                  value="no"
                  label="Tidak"
                  checked={!form.hideQuestionTitle}
                  onChange={() => handleCheckboxChange('hideQuestionTitle', false)}
                />
              </div>
            </div>
          </div>

          {/* Jumlah Maksimum Percobaan */}
          <TextInput
            label="Jumlah Maksimum Percobaan"
            name="maxAttempts"
            type="number"
            placeholder="Masukkan jumlah maksimum percobaan"
            value={form.maxAttempts}
            onChange={handleInputChange}
            appearance="outline"
          />

          {/* Checkboxes */}
          <div className="flex flex-col gap-5 mt-8">
            <Checkbox
              label="Aktifkan waktu mulai"
              checked={form.enableStartTime}
              onChange={(e) => handleCheckboxChange('enableStartTime', e.currentTarget.checked)}
             
            />

            <Checkbox
              label="Aktifkan waktu berakhir"
              checked={form.enableEndTime}
              onChange={(e) => handleCheckboxChange('enableEndTime', e.currentTarget.checked)}
             
            />

            <Checkbox
              label="Simpan hasil negatif antar soal"
              checked={form.saveNegativeScores}
              onChange={(e) => handleCheckboxChange('saveNegativeScores', e.currentTarget.checked)}
              
            />

            <Checkbox
              label="Simpan jawaban benar untuk percobaan berikutnya"
              checked={form.saveCorrectAnswers}
              onChange={(e) => handleCheckboxChange('saveCorrectAnswers', e.currentTarget.checked)}
             
            />

            <Checkbox
              label="Periksa jawaban saya"
              checked={form.checkAnswers}
              onChange={(e) => handleCheckboxChange('checkAnswers', e.currentTarget.checked)}
            
            />

            <Checkbox
              label="Aktifkan kontrol waktu"
              checked={form.enableTimeControl}
              onChange={(e) => handleCheckboxChange('enableTimeControl', e.currentTarget.checked)}
            
            />
          </div>

          {/* Persentase Lulus */}
          <div>
            <label className="block text-sm font-semibold text-black-900 mb-3">
              Persentase Lulus
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <TextInput
                  name="passPercentage"
                  type="number"
                  placeholder="Masukkan persentase"
                  value={form.passPercentage}
                  onChange={handleInputChange}
                  appearance="outline"
                />
              </div>
              <div className="flex items-center px-4 rounded-lg border border-white-300 bg-white-100 text-white-500 font-medium">
                %
              </div>
            </div>
          </div>

          {/* Teks Akhir Test */}
          <div>
            <label className="block text-sm font-semibold text-black-900 mb-3">
              Teks Tampil di Bagian Akhir Tes
            </label>
            <textarea
              name="endMessage"
              value={form.endMessage}
              onChange={handleInputChange}
              placeholder="Masukkan pesan yang akan ditampilkan di akhir tes..."
              className="w-full h-32 px-4 py-3 rounded-lg border border-white-300 bg-white-00 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
            />
          </div>

          {/* Update Learning Path */}
          <Checkbox
            label="Perbarui judul ini di jalur pembelajaran"
            checked={form.updateLearningPath}
            onChange={(e) => handleCheckboxChange('updateLearningPath', e.currentTarget.checked)}
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            variant="primary"
            appearance="solid"
            onClick={() => navigate({ to: '/exams/add-questions' })}
            leftIcon={<span>+</span>}
          >
            Lanjut Ke Pertanyaan
          </Button>
        </div>
      </div>
    </div>
  );
}
