import { Link } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useNavigate } from '@tanstack/react-router';
import { useLottie } from 'lottie-react';
import { useEffect, useState } from 'react';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/TextInput';
import SlideCarousel from '@/components/shared/SlideCarousel';
import { register as registerApi } from '@/services/auth.service';
import { getErrorMessage } from '@/lib/error';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Nama minimal 2 karakter'),
    email: z.string().email('Email tidak valid'),
    password: z
      .string()
      .min(8, 'Password minimal 8 karakter')
      .regex(/[a-z]/, 'Password harus mengandung huruf kecil')
      .regex(/[A-Z]/, 'Password harus mengandung huruf besar')
      .regex(/\d/, 'Password harus mengandung angka'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Password tidak cocok',
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [lottieData, setLottieData] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    fetch('/lottie_examspreparation..json')
      .then((res) => res.json())
      .then(setLottieData)
      .catch(() => {});
  }, []);

  const lottieInstance = useLottie(
    { animationData: lottieData ?? undefined, loop: true, autoplay: true },
    { width: '100%', height: '100%' },
  );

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
      toast.success('Registrasi berhasil! Silakan login.');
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
              Buat akun baru
            </h1>
            <p className="mt-4 text-[15px] text-white-500 leading-relaxed">
              Daftar sekarang dan mulai perjalanan bersama{' '}
              <span className="font-bold text-primary-500">SmartExam</span>.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <TextInput
              label="Nama Lengkap"
              placeholder="John Doe"
              required
              errorMessage={errors.name?.message}
              {...register('name')}
            />

            <TextInput
              label="Email"
              type="email"
              placeholder="nama@email.com"
              required
              errorMessage={errors.email?.message}
              {...register('email')}
            />

            <TextInput
              label="Password"
              type="password"
              placeholder="Minimal 8 karakter, huruf besar, kecil, dan angka"
              required
              errorMessage={errors.password?.message}
              {...register('password')}
            />

            <TextInput
              label="Konfirmasi Password"
              type="password"
              placeholder="Ulangi password"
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
              {isSubmitting ? 'Memproses...' : 'Daftar'}
            </Button>
          </form>

          {/* Login link */}
          <p className="mt-10 text-center text-sm text-white-500">
            Sudah punya akun?{' '}
            <Link to="/login" className="font-bold text-primary-500 hover:text-primary-600 transition-colors underline underline-offset-4 decoration-primary-200 hover:decoration-primary-400">
              Masuk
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

        {/* Decorative rings */}
        <div className="absolute top-20 right-24 w-20 h-20 rounded-full border-2 border-primary-200/30 pointer-events-none" />
        <div className="absolute bottom-28 left-20 w-12 h-12 rounded-full border-2 border-secondary-300/30 pointer-events-none" />

        <div className="relative z-10 text-center max-w-lg animate-fade-up-delay">
          {/* Lottie Illustration */}
          <div className="w-80 h-80 mx-auto mb-8">
            {lottieData && lottieInstance.View}
          </div>

          <SlideCarousel slides={[
            { title: 'Mulai perjalananmu\nhari ini', desc: 'Buat dan kelola ujian dengan mudah. Daftar dan raih potensi terbaikmu.' },
            { title: 'Gratis untuk\nselamanya', desc: 'Nikmati semua fitur utama tanpa biaya. Upgrade kapan saja.' },
            { title: 'Bergabung dengan\nribuan pengguna', desc: 'Komunitas pendidik yang terus berkembang di seluruh Indonesia.' },
          ]} />
        </div>
      </div>
    </div>
  );
}
