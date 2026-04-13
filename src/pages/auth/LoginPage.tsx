import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/stores/auth.store';
import { useNavigate } from '@tanstack/react-router';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import AuthHeroPanel from '@/components/shared/AuthHeroPanel';
import { login as loginApi } from '@/services/auth.service';
import { mapUserResponseToStoreUser } from '@/types/auth.types';
import { getErrorMessage } from '@/lib/error';
import i18n from '@/lib/i18n';

const loginSchema = z.object({
  email: z.string().email(i18n.t('validation.email')),
  password: z.string().min(1, i18n.t('validation.required', { field: 'Password' })),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const heroSlides = [
    { title: t('auth.login.hero1Title'), desc: t('auth.login.hero1Desc') },
    { title: t('auth.login.hero2Title'), desc: t('auth.login.hero2Desc') },
    { title: t('auth.login.hero3Title'), desc: t('auth.login.hero3Desc') },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      const response = await loginApi(data);
      const user = mapUserResponseToStoreUser(response.user);
      login(user, response.token, response.refreshToken);
      toast.success(t('auth.login.success', { name: user.name }));
      navigate({ to: '/dashboard' });
    } catch (error) {
      const message = await getErrorMessage(error);
      toast.error(message);
    }
  };

  return (
    <div className="flex min-h-screen font-sans">
      {/* ── Left Panel: Form ────────────────────────────────── */}
      <div className="relative flex flex-col justify-center w-full lg:w-[48%] px-8 sm:px-16 xl:px-24 bg-white-00 overflow-hidden">
        {/* Subtle corner accents */}
        <div className="absolute top-0 left-0 w-52 h-52 bg-gradient-to-br from-primary-50 to-transparent rounded-br-full opacity-60 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-36 h-36 bg-gradient-to-tl from-primary-50 to-transparent rounded-tl-full opacity-40 pointer-events-none" />

        <div className="relative z-10 w-full max-w-md mx-auto animate-fade-up">
          {/* Logo */}
          <div className="mb-12">
            <img src="/smart_exam.svg" alt="SmartExam" className="h-10 drop-shadow-sm" />
          </div>

          {/* Heading */}
          <div className="mb-9">
            <h1 className="text-3xl sm:text-[2.5rem] font-extrabold text-black-900 leading-tight tracking-tight">
              {t('auth.login.title')}
            </h1>
            <p className="mt-4 text-[15px] text-white-500 leading-relaxed">
              {t('auth.login.subtitlePlain')}{' '}
              <span className="font-bold text-primary-500">{t('app.name')}</span>.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <TextInput
              label={t('auth.login.email')}
              type="email"
              placeholder={t('auth.login.emailPlaceholder')}
              required
              errorMessage={errors.email?.message}
              {...register('email')}
            />

            <div>
              <TextInput
                label={t('auth.login.password')}
                type="password"
                placeholder={t('auth.login.passwordPlaceholder')}
                required
                errorMessage={errors.password?.message}
                {...register('password')}
              />
              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  onClick={() => toast.info(t('auth.login.forgotPasswordToast'))}
                  className="text-xs font-semibold text-primary-500 hover:text-primary-600 transition-colors cursor-pointer"
                >
                  {t('auth.login.forgotPassword')}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              fullWidth
              disabled={isSubmitting}
              className="!py-3.5 !rounded-full !text-base !font-bold !shadow-[0_4px_20px_rgba(0,118,210,0.3)] hover:!shadow-[0_6px_28px_rgba(0,118,210,0.45)] !transition-all !duration-200"
            >
              {isSubmitting ? t('auth.login.submitting') : t('auth.login.submit')}
            </Button>
          </form>

          {/* Info registrasi */}
          <p className="mt-10 text-center text-sm text-white-500">
            {t('auth.login.noAccount')} <span className="font-bold text-primary-500">{t('auth.login.noAccountAdmin')}</span> {t('auth.login.noAccountSuffix')}
          </p>
        </div>

        {/* Footer */}
        <p className="absolute bottom-6 left-8 sm:left-16 xl:left-24 text-xs text-white-400">
          {t('app.copyright', { year: new Date().getFullYear(), company: t('app.name') })}
        </p>
      </div>

      {/* ── Right Panel: Hero ───────────────────────────────── */}
      <AuthHeroPanel slides={heroSlides} />
    </div>
  );
}
