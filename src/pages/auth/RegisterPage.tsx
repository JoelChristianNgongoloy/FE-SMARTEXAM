import { Link } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useNavigate } from '@tanstack/react-router';
import Button from '@/components/shared/Buttons';
import TextInput from '@/components/shared/Text_input';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Nama minimal 2 karakter'),
    email: z.string().email('Email tidak valid'),
    password: z.string().min(6, 'Password minimal 6 karakter'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Password tidak cocok',
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (_data: RegisterForm) => {
    try {
      // TODO: Replace with actual API call
      // await api.post('auth/register', { json: data }).json();

      toast.success('Registrasi berhasil! Silakan login.');
      navigate({ to: '/login' });
    } catch {
      toast.error('Registrasi gagal. Silakan coba lagi.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-12rem)] px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-black-900">Daftar Akun SmartEdu</h1>
          <p className="mt-2 text-sm text-white-500">
            Buat akun baru untuk mulai menggunakan SmartEdu
          </p>
        </div>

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
            placeholder="Minimal 6 karakter"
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
          >
            {isSubmitting ? 'Memproses...' : 'Daftar'}
          </Button>
        </form>

        <p className="text-center text-sm text-white-500">
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-primary-500 hover:text-primary-600">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
