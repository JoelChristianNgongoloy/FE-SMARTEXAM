import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faPlus } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import SelectField from '@/components/shared/SelectField';
import RadioButton from '@/components/shared/RadioButton';

// Role options moved inside component for i18n

const TIMEZONE_OPTIONS = [
  { label: '(GMT+07:00) Jakarta, Bangkok, Hanoi', value: 'Asia/Jakarta' },
  { label: '(GMT+08:00) Makassar, Singapore, Taipei', value: 'Asia/Makassar' },
  { label: '(GMT+09:00) Jayapura, Tokyo, Seoul', value: 'Asia/Jayapura' },
];

export default function UserAddPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const ROLE_OPTIONS = [
    { label: t('userAdd.roleAdmin'), value: 'admin' },
    { label: t('userAdd.roleTeacher'), value: 'teacher' },
    { label: t('userAdd.roleStudent'), value: 'student' },
  ];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: '' as string | number,
    password: '',
    timezone: 'Asia/Jakarta' as string | number,
    status: 'active',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isFormValid = form.name.trim() && form.email.trim() && form.role && form.password.length >= 8;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    try {
      // TODO: Replace with actual POST /api/v1/users API call
      toast.info(t('userAdd.toastInfo'));
      navigate({ to: '/users/list' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 p-6 bg-gray-50 min-h-screen font-sans">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate({ to: '/users/list' })}
          className="w-10 h-10 rounded-full bg-white border border-white-100 flex items-center justify-center hover:bg-gray-50 transition-all shadow-sm"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-white-400" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{t('userAdd.title')}</h1>
      </div>

      <div className="bg-white rounded-4xl p-10 border border-white-100 shadow-sm">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8" onSubmit={handleSubmit}>
          <TextInput
            label={t('userAdd.fullName')}
            placeholder={t('userAdd.fullNamePlaceholder')}
            required
            appearance="outline"
            inputClassName="rounded-2xl"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
          />
          <TextInput
            label={t('userAdd.email')}
            type="email"
            placeholder={t('userAdd.emailPlaceholder')}
            required
            appearance="outline"
            inputClassName="rounded-2xl"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
          <TextInput
            label={t('userAdd.phone')}
            placeholder={t('userAdd.phonePlaceholder')}
            appearance="outline"
            inputClassName="rounded-2xl"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
          />
          <SelectField
            label={t('userAdd.role')}
            placeholder={t('userAdd.rolePlaceholder')}
            options={ROLE_OPTIONS}
            value={form.role}
            onChange={(v) => updateField('role', v)}
            variant="outline"
            required
          />
          <TextInput
            label={t('userAdd.password')}
            type="password"
            placeholder={t('userAdd.passwordPlaceholder')}
            required
            appearance="outline"
            inputClassName="rounded-2xl"
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
          />
          <SelectField
            label={t('userAdd.timezone')}
            options={TIMEZONE_OPTIONS}
            value={form.timezone}
            onChange={(v) => updateField('timezone', v)}
            variant="outline"
          />

          <div className="flex flex-col gap-3">
            <label className="text-sm font-semibold text-gray-900">{t('userAdd.accountStatus')}</label>
            <div className="flex items-center gap-8">
              <RadioButton label={t('userAdd.statusActive')} name="account_status" checked={form.status === 'active'} onChange={() => updateField('status', 'active')} />
              <RadioButton label={t('userAdd.statusInactive')} name="account_status" checked={form.status === 'inactive'} onChange={() => updateField('status', 'inactive')} />
            </div>
          </div>

          <div className="md:col-span-2 pt-10 flex gap-4 border-t border-white-100">
            <Button
              type="submit"
              variant="primary"
              className="px-10 py-3 rounded-full"
              disabled={!isFormValid || isSubmitting}
              leftIcon={<FontAwesomeIcon icon={faPlus} className="text-xs" />}
            >
              {isSubmitting ? t('userAdd.saving') : t('userAdd.save')}
            </Button>
            <Button
              type="button"
              variant="primary"
              appearance="outline"
              className="px-10 py-3 rounded-full"
              onClick={() => navigate({ to: '/users/list' })}
            >
              {t('userAdd.cancel')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}