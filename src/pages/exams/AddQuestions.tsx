import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '@/stores/auth.store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import PageHeader from '@/components/shared/PageHeader';
import SelectField from '@/components/shared/SelectField';
import Checkbox from '@/components/shared/Checkbox';
import Button from '@/components/shared/Buttons';
import type { SelectOption } from '@/components/shared/SelectField';
import { useTranslation } from 'react-i18next';

interface AddQuestionFormState {
  questionType: string | number;
  test: string | number;
  defaultContent: boolean;
}

export default function AddQuestionsPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { t } = useTranslation();

  const questionTypeOptions: SelectOption[] = [
    { label: t('addQuestions.multipleChoice'), value: 'multiple_choice' },
    { label: t('addQuestions.essay'), value: 'essay' },
    { label: t('addQuestions.uraian'), value: 'uraian' },
    { label: t('addQuestions.trueFalse'), value: 'true_false' },
  ];

  const testOptions: SelectOption[] = [
    { label: t('addQuestions.finalExam'), value: 'exam_1' },
    { label: t('addQuestions.midExam'), value: 'exam_2' },
    { label: t('addQuestions.quiz'), value: 'exam_3' },
    { label: t('addQuestions.preTest'), value: 'exam_4' },
  ];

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
        title={t('addQuestions.title')}
        description={t('addQuestions.descriptionTemplate', { name: user?.name })}
      />

      {/* Form Card */}
      <div className="rounded-2xl border border-white-200 bg-white-00 p-6">
        <div className="grid grid-cols-1 gap-6 max-w-3xl">
          {/* Tipe Pertanyaan Select */}
          <SelectField
            label={t('addQuestions.questionType')}
            placeholder={t('addQuestions.questionTypePlaceholder')}
            options={questionTypeOptions}
            value={formState.questionType}
            onChange={handleQuestionTypeChange}
            required
          />

          {/* Tes Select */}
          <SelectField
            label={t('addQuestions.test')}
            placeholder={t('addQuestions.testPlaceholder')}
            options={testOptions}
            value={formState.test}
            onChange={handleTestChange}
            required
          />

          {/* Checkbox: Buat konten default */}
          <Checkbox
            label={t('addQuestions.defaultContent')}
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
              {t('addQuestions.createQuestion')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
