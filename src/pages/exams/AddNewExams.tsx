import { useState, type ChangeEvent } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSlidersH } from '@fortawesome/free-solid-svg-icons';
import PageHeader from '@/components/shared/PageHeader';
import TextInput from '@/components/shared/TextInput';
import SelectField from '@/components/shared/SelectField';
import RadioButton from '@/components/shared/RadioButton';
import Checkbox from '@/components/shared/Checkbox';
import RichTextEditor from '@/components/shared/RichTextEditor';
import Button from '@/components/shared/Buttons';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();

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
        title={t('addNewExams.title')}
        description={t('addNewExams.description')}
      />

      {/* Main Form Card */}
      <div className="rounded-2xl border border-white-200 bg-white-00 p-6 space-y-6">
        {/* Nama Latihan */}
        <div>
          <label className="block text-sm font-semibold text-black-900 mb-3">
            {t('addNewExams.exerciseName')} <span className="text-error-500">*</span>
          </label>
          <div className="flex gap-2">
            <div className="flex-1">
              <TextInput
                name="name"
                placeholder={t('addNewExams.exerciseNamePlaceholder')}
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
            label={t('addNewExams.exerciseDesc')}
            placeholder={t('addNewExams.exerciseDescPlaceholder')}
            value={form.description}
            onChange={(val) => setForm((prev) => ({ ...prev, description: val }))}
            maxLength={5000}
          />
        </div>

        {/* Select Fields */}
        <div className="space-y-5">
          {/* Umpan Balik */}
          <SelectField
            label={t('addNewExams.feedback')}
            placeholder={t('addNewExams.feedbackPlaceholder')}
            options={[
              { label: t('addNewExams.feedbackNone'), value: 'none' },
              { label: t('addNewExams.feedbackCorrect'), value: 'correct_answers' },
              { label: t('addNewExams.feedbackDetailed'), value: 'detailed_feedback' },
            ]}
            value={form.feedback}
            onChange={handleSelectChange('feedback')}
          />

          {/* Tampilkan Nilai Kepada Siswa */}
          <SelectField
            label={t('addNewExams.showScore')}
            placeholder={t('addNewExams.showScorePlaceholder')}
            options={[
              { label: t('addNewExams.scoreNone'), value: 'no_score' },
              { label: t('addNewExams.scoreOnly'), value: 'score_only' },
              { label: t('addNewExams.scorePercentage'), value: 'score_percentage' },
            ]}
            value={form.showScore}
            onChange={handleSelectChange('showScore')}
          />

          {/* Pertanyaan per Halaman */}
          <div>
            <label className="block text-sm font-semibold text-black-900 mb-3">
              {t('addNewExams.questionsPerPage')}
            </label>
            <div className="flex gap-6">
              <RadioButton
                name="questionsPerPage"
                value="specific"
                label={t('addNewExams.specificPage')}
                checked={form.questionsPerPage === 'specific'}
                onChange={() => handleRadioChange('questionsPerPage', 'specific')}
              />
              <RadioButton
                name="questionsPerPage"
                value="one"
                label={t('addNewExams.onePerPage')}
                checked={form.questionsPerPage === 'one'}
                onChange={() => handleRadioChange('questionsPerPage', 'one')}
              />
            </div>
          </div>

          {/* Jenis Pemilihan Soal */}
          <SelectField
            label={t('addNewExams.questionSelectionType')}
            placeholder={t('addNewExams.questionSelectionPlaceholder')}
            options={[
              { label: t('addNewExams.randomBank'), value: 'random_bank' },
              { label: t('addNewExams.orderedBank'), value: 'ordered_bank' },
              { label: t('addNewExams.specificQuestions'), value: 'specific_questions' },
            ]}
            value={form.questionSelectionType}
            onChange={handleSelectChange('questionSelectionType')}
          />

          {/* Toggle-like Radio Options */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-black-900 mb-3">
                {t('addNewExams.shuffleAnswers')}
              </label>
              <div className="flex gap-6">
                <RadioButton
                  name="shuffleAnswers"
                  value="yes"
                  label={t('addNewExams.yes')}
                  checked={form.shuffleAnswers}
                  onChange={() => handleCheckboxChange('shuffleAnswers', true)}
                />
                <RadioButton
                  name="shuffleAnswers"
                  value="no"
                  label={t('addNewExams.no')}
                  checked={!form.shuffleAnswers}
                  onChange={() => handleCheckboxChange('shuffleAnswers', false)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-black-900 mb-3">
                {t('addNewExams.showQuestionCategory')}
              </label>
              <div className="flex gap-6">
                <RadioButton
                  name="showCategory"
                  value="yes"
                  label={t('addNewExams.yes')}
                  checked={form.showQuestionCategory}
                  onChange={() => handleCheckboxChange('showQuestionCategory', true)}
                />
                <RadioButton
                  name="showCategory"
                  value="no"
                  label={t('addNewExams.no')}
                  checked={!form.showQuestionCategory}
                  onChange={() => handleCheckboxChange('showQuestionCategory', false)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-black-900 mb-3">
                {t('addNewExams.hideQuestionTitle')}
              </label>
              <div className="flex gap-6">
                <RadioButton
                  name="hideTitle"
                  value="yes"
                  label={t('addNewExams.yes')}
                  checked={form.hideQuestionTitle}
                  onChange={() => handleCheckboxChange('hideQuestionTitle', true)}
                />
                <RadioButton
                  name="hideTitle"
                  value="no"
                  label={t('addNewExams.no')}
                  checked={!form.hideQuestionTitle}
                  onChange={() => handleCheckboxChange('hideQuestionTitle', false)}
                />
              </div>
            </div>
          </div>

          {/* Jumlah Maksimum Percobaan */}
          <TextInput
            label={t('addNewExams.maxAttempts')}
            name="maxAttempts"
            type="number"
            placeholder={t('addNewExams.maxAttemptsPlaceholder')}
            value={form.maxAttempts}
            onChange={handleInputChange}
            appearance="outline"
          />

          {/* Checkboxes */}
          <div className="flex flex-col gap-5 mt-8">
            <Checkbox
              label={t('addNewExams.enableStartTime')}
              checked={form.enableStartTime}
              onChange={(e) => handleCheckboxChange('enableStartTime', e.currentTarget.checked)}
             
            />

            <Checkbox
              label={t('addNewExams.enableEndTime')}
              checked={form.enableEndTime}
              onChange={(e) => handleCheckboxChange('enableEndTime', e.currentTarget.checked)}
             
            />

            <Checkbox
              label={t('addNewExams.saveNegativeScores')}
              checked={form.saveNegativeScores}
              onChange={(e) => handleCheckboxChange('saveNegativeScores', e.currentTarget.checked)}
              
            />

            <Checkbox
              label={t('addNewExams.saveCorrectAnswers')}
              checked={form.saveCorrectAnswers}
              onChange={(e) => handleCheckboxChange('saveCorrectAnswers', e.currentTarget.checked)}
             
            />

            <Checkbox
              label={t('addNewExams.checkAnswers')}
              checked={form.checkAnswers}
              onChange={(e) => handleCheckboxChange('checkAnswers', e.currentTarget.checked)}
            
            />

            <Checkbox
              label={t('addNewExams.enableTimeControl')}
              checked={form.enableTimeControl}
              onChange={(e) => handleCheckboxChange('enableTimeControl', e.currentTarget.checked)}
            
            />
          </div>

          {/* Persentase Lulus */}
          <div>
            <label className="block text-sm font-semibold text-black-900 mb-3">
              {t('addNewExams.passPercentage')}
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <TextInput
                  name="passPercentage"
                  type="number"
                  placeholder={t('addNewExams.passPercentagePlaceholder')}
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
              {t('addNewExams.endMessage')}
            </label>
            <textarea
              name="endMessage"
              value={form.endMessage}
              onChange={handleInputChange}
              placeholder={t('addNewExams.endMessagePlaceholder')}
              className="w-full h-32 px-4 py-3 rounded-lg border border-white-300 bg-white-00 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
            />
          </div>

          {/* Update Learning Path */}
          <Checkbox
            label={t('addNewExams.updateLearningPath')}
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
            {t('addNewExams.continueToQuestions')}
          </Button>
        </div>
      </div>
    </div>
  );
}
