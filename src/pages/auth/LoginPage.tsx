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
      // const res = await api.post('auth/login', { json: data }).json();
      
      // Simulasi login — hapus ini saat API sudah siap
      const mockUser = {
        id: '1',
        name: 'Admin SmartEdu',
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
    <div className="flex items-center justify-center min-h-[calc(100vh-12rem)] px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-black-900">Masuk ke SmartEdu</h1>
          <p className="mt-2 text-sm text-white-500">
            Silakan masukkan email dan password Anda
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
            placeholder="Masukkan password"
            required
            errorMessage={errors.password?.message}
            {...register('password')}
          />

          <Button
            type="submit"
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Memproses...' : 'Masuk'}
          </Button>
        </form>

        <p className="text-center text-sm text-white-500">
          Belum punya akun?{' '}
          <Link to="/register" className="font-semibold text-primary-500 hover:text-primary-600">
            Daftar
          </Link>
        </p>
      </div>
    </div>
  );
}
