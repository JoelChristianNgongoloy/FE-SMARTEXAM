import { Link, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import AuthHeroPanel from '@/components/shared/AuthHeroPanel';
import { register as registerApi } from '@/services/auth.service';
import { getErrorMessage } from '@/lib/error';
import i18n from '@/lib/i18n';

const registerSchema = z
  .object({
    name: z.string().min(2, i18n.t('validation.minLength', { field: 'Nama', min: 2 })),
    email: z.string().email(i18n.t('validation.email')),
    password: z
      .string()
      .min(8, i18n.t('validation.minLength', { field: 'Password', min: 8 }))
      .regex(/[a-z]/, i18n.t('validation.passwordLower'))
      .regex(/[A-Z]/, i18n.t('validation.passwordUpper'))
      .regex(/\d/, i18n.t('validation.passwordDigit')),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: i18n.t('validation.passwordMismatch'),
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const heroSlides = [
    { title: t('auth.register.hero1Title'), desc: t('auth.register.hero1Desc') },
    { title: t('auth.register.hero2Title'), desc: t('auth.register.hero2Desc') },
    { title: t('auth.register.hero3Title'), desc: t('auth.register.hero3Desc') },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerApi({ name: data.name, email: data.email, password: data.password });
      toast.success(t('auth.register.success'));
      navigate({ to: '/login' });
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
              {t('auth.register.title')}
            </h1>
            <p className="mt-4 text-[15px] text-white-500 leading-relaxed">
              {t('auth.register.subtitle')}{' '}
              <span className="font-bold text-primary-500">{t('app.name')}</span>.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <TextInput
              label={t('auth.register.name')}
              placeholder={t('auth.register.namePlaceholder')}
              required
              errorMessage={errors.name?.message}
              {...register('name')}
            />

            <TextInput
              label={t('auth.register.email')}
              type="email"
              placeholder={t('auth.register.emailPlaceholder')}
              required
              errorMessage={errors.email?.message}
              {...register('email')}
            />

            <TextInput
              label={t('auth.register.password')}
              type="password"
              placeholder={t('auth.register.passwordPlaceholder')}
              required
              errorMessage={errors.password?.message}
              {...register('password')}
            />

            <TextInput
              label={t('auth.register.confirmPassword')}
              type="password"
              placeholder={t('auth.register.confirmPasswordPlaceholder')}
              required
              errorMessage={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <Button
              type="submit"
              fullWidth
              disabled={isSubmitting}
              className="!py-3.5 !rounded-full !text-base !font-bold !shadow-[0_4px_20px_rgba(0,118,210,0.3)] hover:!shadow-[0_6px_28px_rgba(0,118,210,0.45)] !transition-all !duration-200"
            >
              {isSubmitting ? t('auth.register.submitting') : t('auth.register.submit')}
            </Button>
          </form>

          {/* Login link */}
          <p className="mt-10 text-center text-sm text-white-500">
            {t('auth.register.hasAccount')}{' '}
            <Link to="/login" className="font-bold text-primary-500 hover:text-primary-600 transition-colors underline underline-offset-4 decoration-primary-200 hover:decoration-primary-400">
              {t('auth.register.loginLink')}
            </Link>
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
