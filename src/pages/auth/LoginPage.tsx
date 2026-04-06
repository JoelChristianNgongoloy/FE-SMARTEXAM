import { Link } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthStore } from '@/stores/auth.store';
import { useNavigate } from '@tanstack/react-router';
import { useLottie } from 'lottie-react';
import { useEffect, useState } from 'react';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/Text_input';
import SlideCarousel from '@/components/shared/SlideCarousel';
import { authenticateUser, MOCK_CREDENTIALS } from '@/lib/rbac';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [lottieData, setLottieData] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    fetch('/lottie_examspreparation..json')
      .then((res) => res.json())
      .then(setLottieData);
  }, []);

  const lottieInstance = useLottie(
    { animationData: lottieData ?? undefined, loop: true, autoplay: true },
    { width: '100%', height: '100%' },
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    const credential = authenticateUser(data.email, data.password);
    if (!credential) {
      toast.error('Login gagal. Email atau password salah.');
      return;
    }
    login(credential.user, credential.token);
    toast.success(`Login berhasil! Selamat datang, ${credential.user.name}.`);
    navigate({ to: '/' });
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
                <Link to="/login" className="text-xs font-semibold text-primary-500 hover:text-primary-600 transition-colors">
                  Lupa Password?
                </Link>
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

          {/* Demo Credentials */}
          <div className="mt-8 rounded-xl border border-dashed border-white-200 bg-white-100/40 p-4">
            <p className="text-xs font-bold text-white-500 mb-3 text-center uppercase tracking-wider">Demo Credentials</p>
            <div className="space-y-2">
              {MOCK_CREDENTIALS.map((cred) => (
                <button
                  key={cred.email}
                  type="button"
                  onClick={() => {
                    setValue('email', cred.email);
                    setValue('password', cred.password);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white-00 border border-white-200 hover:border-primary-300 hover:bg-primary-0 transition-colors text-left group"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-black-900 truncate">{cred.email}</p>
                    <p className="text-[11px] text-white-400">{cred.password}</p>
                  </div>
                  <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-primary-50 text-primary-600 group-hover:bg-primary-100 transition-colors flex-shrink-0">
                    {cred.user.role}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="absolute bottom-6 left-8 sm:left-16 xl:left-24 text-xs text-white-400">
          © 2026 SmartExam. All rights reserved.
        </p>
      </div>

      {/* ── Right Panel: Hero ───────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[52%] items-center justify-center p-12 relative overflow-hidden bg-gradient-to-br from-primary-50 via-primary-0 to-primary-100">
        {/* Animated gradient blobs */}
        <div className="absolute -top-24 -right-16 w-[420px] h-[420px] bg-gradient-to-br from-primary-200 to-primary-100 opacity-40 blur-3xl animate-blob" />
        <div className="absolute -bottom-32 -left-20 w-[360px] h-[360px] bg-gradient-to-tr from-secondary-200 to-primary-50 opacity-30 blur-3xl animate-blob-slow" />
        <div className="absolute top-[38%] left-[18%] w-60 h-60 bg-gradient-to-r from-primary-100 to-primary-200 opacity-25 blur-2xl animate-blob-mid" />

        {/* Decorative dot grids */}
        <div className="absolute top-14 left-14 grid grid-cols-3 gap-3 opacity-15 pointer-events-none">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary-400" />
          ))}
        </div>
        <div className="absolute bottom-14 right-14 grid grid-cols-3 gap-3 opacity-15 pointer-events-none">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary-400" />
          ))}
        </div>

        {/* Decorative ring */}
        <div className="absolute top-20 right-24 w-20 h-20 rounded-full border-2 border-primary-200/30 pointer-events-none" />
        <div className="absolute bottom-28 left-20 w-12 h-12 rounded-full border-2 border-secondary-300/30 pointer-events-none" />

        <div className="relative z-10 text-center max-w-lg animate-fade-up-delay">
          {/* Lottie Illustration */}
          <div className="w-80 h-80 mx-auto mb-8">
            {lottieData && lottieInstance.View}
          </div>

          <SlideCarousel slides={[
            { title: 'Ujian jadi lebih mudah\ndan terorganisir', desc: 'Buat ujian, kelola peserta, dan pantau hasil — semuanya dalam satu platform.' },
            { title: 'Mudah digunakan\nuntuk siapa saja', desc: 'Antarmuka intuitif yang dirancang untuk guru, dosen, dan pengelola ujian.' },
            { title: 'Aman dan\nterpercaya', desc: 'Data ujian terenkripsi dan tersimpan aman di server kami.' },
          ]} />
        </div>
      </div>
    </div>
  );
}
