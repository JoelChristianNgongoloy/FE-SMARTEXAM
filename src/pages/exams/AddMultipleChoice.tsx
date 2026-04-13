import { useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import PageHeader from '@/components/shared/PageHeader';
import TextInput from '@/components/shared/TextInput';
import SelectField from '@/components/shared/SelectField';
import RichTextEditor from '@/components/shared/RichTextEditor';
import Button from '@/components/shared/Buttons';
import type { SelectOption } from '@/components/shared/SelectField';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

interface AnswerOption {
  id: string;
  text: string;
  comment: string;
  isCorrect: boolean;
  score: number;
}

interface MultipleChoiceFormState {
  questionText: string;
  comment: string;
  difficulty: string | number;
  category: string | number;
  answers: AnswerOption[];
}

const generateId = () => `answer-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export default function AddMultipleChoicePage() {
  const user = useAuthStore((s) => s.user);
  const { t } = useTranslation();

  const difficultyOptions: SelectOption[] = [
    { label: t('addMultipleChoice.easy'), value: 'easy' },
    { label: t('addMultipleChoice.medium'), value: 'medium' },
    { label: t('addMultipleChoice.hard'), value: 'hard' },
  ];

  const categoryOptions: SelectOption[] = [
    { label: 'Matematika', value: 'math' },
    { label: 'Bahasa Indonesia', value: 'bahasa' },
    { label: 'Bahasa Inggris', value: 'english' },
    { label: 'Sains', value: 'science' },
    { label: 'Sosial', value: 'social' },
  ];

  const [formState, setFormState] = useState<MultipleChoiceFormState>({
    questionText: '',
    comment: '',
    difficulty: '',
    category: '',
    answers: [
      { id: generateId(), text: '', comment: '', isCorrect: true, score: 5 },
      { id: generateId(), text: '', comment: '', isCorrect: false, score: -1 },
      { id: generateId(), text: '', comment: '', isCorrect: false, score: -1 },
    ],
  });

  const handleQuestionTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState((prev) => ({ ...prev, questionText: e.target.value }));
  };

  const handleCommentChange = (value: string) => {
    setFormState((prev) => ({ ...prev, comment: value }));
  };

  const handleDifficultyChange = (value: string | number) => {
    setFormState((prev) => ({ ...prev, difficulty: value }));
  };

  const handleCategoryChange = (value: string | number) => {
    setFormState((prev) => ({ ...prev, category: value }));
  };

  const handleAnswerChange = (id: string, field: keyof AnswerOption, value: string | number | boolean) => {
    setFormState((prev) => ({
      ...prev,
      answers: prev.answers.map((answer) =>
        answer.id === id ? { ...answer, [field]: value } : answer
      ),
    }));
  };

  const handleCorrectAnswerChange = (id: string) => {
    setFormState((prev) => ({
      ...prev,
      answers: prev.answers.map((answer) => ({
        ...answer,
        isCorrect: answer.id === id,
      })),
    }));
  };

  const handleAddAnswer = () => {
    setFormState((prev) => ({
      ...prev,
      answers: [...prev.answers, { id: generateId(), text: '', comment: '', isCorrect: false, score: -1 }],
    }));
  };

  const handleDeleteAnswer = (id: string) => {
    if (formState.answers.length > 2) {
      setFormState((prev) => ({
        ...prev,
        answers: prev.answers.filter((answer) => answer.id !== id),
      }));
    }
  };

  const handleSubmit = () => {
    if (!isFormValid) {
      toast.error(t('addMultipleChoice.validationError'));
      return;
    }
    // TODO: Replace with actual POST API call
    toast.success(t('addMultipleChoice.successToast'));
    setFormState({
      questionText: '',
      comment: '',
      difficulty: '',
      category: '',
      answers: [
        { id: generateId(), text: '', comment: '', isCorrect: false, score: 0 },
        { id: generateId(), text: '', comment: '', isCorrect: false, score: 0 },
      ],
    });
  };

  const isFormValid =
    formState.questionText.trim() &&
    formState.difficulty &&
    formState.category &&
    formState.answers.some((a) => a.text.trim()) &&
    formState.answers.some((a) => a.isCorrect);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={t('addMultipleChoice.title')}
        description={t('addMultipleChoice.descriptionTemplate', { name: user?.name })}
      />

      {/* Form Card */}
      <div className="rounded-2xl border border-white-200 bg-white-00 p-6">
        <div className="space-y-6">
          {/* Question Text */}
          <TextInput
            label={t('addMultipleChoice.question')}
            placeholder={t('addMultipleChoice.questionPlaceholder')}
            value={formState.questionText}
            onChange={handleQuestionTextChange}
            required
          />

          {/* Comment */}
          <RichTextEditor
            label={t('addMultipleChoice.optionalComment')}
            placeholder={t('addMultipleChoice.commentPlaceholder')}
            value={formState.comment}
            onChange={handleCommentChange}
            maxLength={5000}
          />

          {/* Difficulty & Category */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SelectField
              label={t('addMultipleChoice.difficulty')}
              placeholder={t('addMultipleChoice.difficultyPlaceholder')}
              options={difficultyOptions}
              value={formState.difficulty}
              onChange={handleDifficultyChange}
              required
            />

            <SelectField
              label={t('addMultipleChoice.category')}
              placeholder={t('addMultipleChoice.categoryPlaceholder')}
              options={categoryOptions}
              value={formState.category}
              onChange={handleCategoryChange}
              required
            />
          </div>

          {/* Answer Table */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-black-900">
              {t('addMultipleChoice.answers')} <span className="text-error-500">*</span>
            </label>

            <div className="rounded-xl border border-white-200 overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-[40px_1fr_1fr_80px_40px] bg-primary-50 text-primary-500 text-sm font-semibold px-4 py-3 gap-3">
                <div className="text-center">{t('addMultipleChoice.colCorrect')}</div>
                <div>{t('addMultipleChoice.colAnswer')}</div>
                <div>{t('addMultipleChoice.colComment')}</div>
                <div className="text-center">{t('addMultipleChoice.colScore')}</div>
                <div />
              </div>

              {/* Table Rows */}
              {formState.answers.map((answer) => (
                <div
                  key={answer.id}
                  className="grid grid-cols-[40px_1fr_1fr_80px_40px] items-center gap-3 px-4 py-3 border-t border-white-100 hover:bg-white-50 transition-colors"
                >
                  {/* Radio Button */}
                  <div className="flex justify-center">
                    <input
                      type="radio"
                      name="correct-answer"
                      checked={answer.isCorrect}
                      onChange={() => handleCorrectAnswerChange(answer.id)}
                      className="w-4 h-4 cursor-pointer"
                    />
                  </div>

                  {/* Answer Text */}
                  <input
                    type="text"
                    placeholder={t('addMultipleChoice.answerPlaceholder')}
                    value={answer.text}
                    onChange={(e) => handleAnswerChange(answer.id, 'text', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-white-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  />

                  {/* Comment */}
                  <input
                    type="text"
                    placeholder={t('addMultipleChoice.commentFieldPlaceholder')}
                    value={answer.comment}
                    onChange={(e) => handleAnswerChange(answer.id, 'comment', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-white-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  />

                  {/* Score */}
                  <div className="text-center text-sm font-medium text-black-700">
                    {answer.score}
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteAnswer(answer.id)}
                    disabled={formState.answers.length <= 2}
                    className="text-error-500 hover:text-error-700 disabled:text-white-300 disabled:cursor-not-allowed transition-colors"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              ))}

              {/* Add Answer Button */}
              <div className="px-4 py-3 bg-white-50 border-t border-white-100 text-primary-500 text-sm font-medium cursor-pointer hover:bg-white-100 transition-colors flex items-center gap-2" onClick={handleAddAnswer}>
                <FontAwesomeIcon icon={faPlus} size="sm" />
                {t('addMultipleChoice.addOption')}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="primary"
              appearance="solid"
              leftIcon={<FontAwesomeIcon icon={faPlus} size="sm" />}
              onClick={handleSubmit}
              disabled={!isFormValid}
            >
              {t('addMultipleChoice.addToExercise')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
