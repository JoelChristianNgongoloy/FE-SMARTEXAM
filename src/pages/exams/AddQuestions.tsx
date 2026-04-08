import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '@/stores/auth.store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import PageHeader from '@/components/shared/PageHeader';
import SelectField from '@/components/shared/Select_field';
import Checkbox from '@/components/shared/Check_box';
import Button from '@/components/shared/Buttons';
import type { SelectOption } from '@/components/shared/Select_field';

interface AddQuestionFormState {
  questionType: string | number;
  test: string | number;
  defaultContent: boolean;
}

const QUESTION_TYPE_OPTIONS: SelectOption[] = [
  { label: 'Pilihan Ganda', value: 'multiple_choice' },
  { label: 'Essay', value: 'essay' },
  { label: 'Uraian', value: 'uraian' },
  { label: 'Benar/Salah', value: 'true_false' },
];

const TEST_OPTIONS: SelectOption[] = [
  { label: 'Ujian Akhir Semester', value: 'exam_1' },
  { label: 'Ujian Tengah Semester', value: 'exam_2' },
  { label: 'Kuis', value: 'exam_3' },
  { label: 'Pre Test', value: 'exam_4' },
];

export default function AddQuestionsPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const [formState, setFormState] = useState<AddQuestionFormState>({
    questionType: '',
    test: '',
    defaultContent: false,
  });

  const handleQuestionTypeChange = (value: string | number) => {
    setFormState((prev) => ({ ...prev, questionType: value }));
  };

  const handleTestChange = (value: string | number) => {
    setFormState((prev) => ({ ...prev, test: value }));
  };

  const handleDefaultContentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState((prev) => ({ ...prev, defaultContent: e.target.checked }));
  };

  const isFormValid = formState.questionType && formState.test;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Tambah Soal"
        description={`Buat soal baru untuk ujian Anda, ${user?.name}.`}
      />

      {/* Form Card */}
      <div className="rounded-2xl border border-white-200 bg-white-00 p-6">
        <div className="grid grid-cols-1 gap-6 max-w-3xl">
          {/* Tipe Pertanyaan Select */}
          <SelectField
            label="Tipe Pertanyaan"
            placeholder="Pilih tipe pertanyaan..."
            options={QUESTION_TYPE_OPTIONS}
            value={formState.questionType}
            onChange={handleQuestionTypeChange}
            required
          />

          {/* Tes Select */}
          <SelectField
            label="Tes"
            placeholder="Pilih tes..."
            options={TEST_OPTIONS}
            value={formState.test}
            onChange={handleTestChange}
            required
          />

          {/* Checkbox: Buat konten default */}
          <Checkbox
            label="Buat konten default"
            checked={formState.defaultContent}
            onChange={handleDefaultContentChange}
          />

          {/* Create Button */}
          <div>
            <Button
              variant="primary"
              appearance="solid"
              leftIcon={<FontAwesomeIcon icon={faPlus} size="sm" />}
              onClick={() => navigate({ to: '/exams/add-multiple-choice' })}
              disabled={!isFormValid}
              className="h-11"
            >
              Buat Pertanyaan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
