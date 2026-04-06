import { Link } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthStore } from '@/stores/auth.store';
import { useNavigate } from '@tanstack/react-router';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/Text_input';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

type LoginForm = z.infer<typeof loginSchema>;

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
      // TODO: Replace with actual API call
      const mockUser = {
        id: '1',
        name: 'Admin SmartExam',
        email: data.email,
      };
      const mockToken = 'mock-jwt-token';

      login(mockUser, mockToken);
      toast.success('Login berhasil!');
      navigate({ to: '/' });
    } catch {
      toast.error('Login gagal. Periksa email dan password Anda.');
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

          {/* Register link */}
          <p className="mt-10 text-center text-sm text-white-500">
            Belum punya akun?{' '}
            <Link to="/register" className="font-bold text-primary-500 hover:text-primary-600 transition-colors underline underline-offset-4 decoration-primary-200 hover:decoration-primary-400">
              Daftar sekarang
            </Link>
          </p>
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
          {/* Glassmorphism Logo Card */}
          <div className="w-72 h-72 mx-auto mb-10 rounded-[2rem] bg-white-00 shadow-[0_8px_40px_rgba(0,118,210,0.1)] border border-white-100/80 flex items-center justify-center animate-float">
            <img src="/smart_exam.png" alt="SmartExam" className="w-44 h-44 object-contain drop-shadow-md" />
          </div>

          <h2 className="text-[1.75rem] font-extrabold text-black-900 leading-snug">
            Ujian jadi lebih mudah<br />dan terorganisir
          </h2>
          <p className="text-sm text-white-500 mt-4 leading-relaxed max-w-sm mx-auto">
            Buat ujian, kelola peserta, dan pantau hasil — semuanya dalam satu platform.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['Buat Ujian', 'Kelola Peserta', 'Pantau Hasil'].map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white-00/80 backdrop-blur-sm text-xs font-semibold text-primary-600 shadow-sm border border-primary-100/50"
              >
                <svg className="w-3.5 h-3.5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {feature}
              </span>
            ))}
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2.5 mt-9">
            <span className="w-2.5 h-2.5 rounded-full bg-white-300/50 transition-all" />
            <span className="w-8 h-2.5 rounded-full bg-primary-500 animate-glow-pulse" />
            <span className="w-2.5 h-2.5 rounded-full bg-white-300/50 transition-all" />
          </div>
        </div>
      </div>
    </div>
  );
}
