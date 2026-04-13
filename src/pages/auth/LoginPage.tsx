import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthStore } from '@/stores/auth.store';
import { useNavigate } from '@tanstack/react-router';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import AuthHeroPanel from '@/components/shared/AuthHeroPanel';
import { login as loginApi } from '@/services/auth.service';
import { mapUserResponseToStoreUser } from '@/types/auth.types';
import { getErrorMessage } from '@/lib/error';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
});

type LoginForm = z.infer<typeof loginSchema>;

const LOGIN_HERO_SLIDES = [
  { title: 'Ujian jadi lebih mudah\ndan terorganisir', desc: 'Buat ujian, kelola peserta, dan pantau hasil — semuanya dalam satu platform.' },
  { title: 'Mudah digunakan\nuntuk siapa saja', desc: 'Antarmuka intuitif yang dirancang untuk guru, dosen, dan pengelola ujian.' },
  { title: 'Aman dan\nterpercaya', desc: 'Data ujian terenkripsi dan tersimpan aman di server kami.' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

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
      toast.success(`Login berhasil! Selamat datang, ${user.name}.`);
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
              Selamat datang!
            </h1>
            <p className="mt-4 text-[15px] text-white-500 leading-relaxed">
              Kelola ujian lebih mudah dan terorganisir dengan{' '}
              <span className="font-bold text-primary-500">SmartExam</span>.
              Mulai sekarang, gratis.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <TextInput
              label="Email"
              type="email"
              placeholder="nama@email.com"
              required
              errorMessage={errors.email?.message}
              {...register('email')}
            />

            <div>
              <TextInput
                label="Password"
                type="password"
                placeholder="Masukkan password"
                required
                errorMessage={errors.password?.message}
                {...register('password')}
              />
              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  onClick={() => toast.info('Fitur lupa password akan segera hadir.')}
                  className="text-xs font-semibold text-primary-500 hover:text-primary-600 transition-colors cursor-pointer"
                >
                  Lupa Password?
                </button>
              </div>
            </div>

            <Button
              type="submit"
              fullWidth
              disabled={isSubmitting}
              className="!py-3.5 !rounded-full !text-base !font-bold !shadow-[0_4px_20px_rgba(0,118,210,0.3)] hover:!shadow-[0_6px_28px_rgba(0,118,210,0.45)] !transition-all !duration-200"
            >
              {isSubmitting ? 'Memproses...' : 'Masuk'}
            </Button>
          </form>

          {/* Info registrasi */}
          <p className="mt-10 text-center text-sm text-white-500">
            Belum punya akun? Hubungi <span className="font-bold text-primary-500">Administrator</span> untuk registrasi.
          </p>
        </div>

        {/* Footer */}
        <p className="absolute bottom-6 left-8 sm:left-16 xl:left-24 text-xs text-white-400">
          © 2026 SmartExam. All rights reserved.
        </p>
      </div>

      {/* ── Right Panel: Hero ───────────────────────────────── */}
      <AuthHeroPanel slides={LOGIN_HERO_SLIDES} />
    </div>
  );
}
