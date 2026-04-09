import type { Role } from '@/stores/auth.store';

// ---------------------------------------------------------------------------
// Auth request DTOs
// ---------------------------------------------------------------------------

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface UpdateProfileRequest {
  name?: string;
  phone?: string;
  picture?: string;
  locale?: string;
  timezone?: string;
}

// ---------------------------------------------------------------------------
// Auth response DTOs
// ---------------------------------------------------------------------------

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  picture: string | null;
  locale: string;
  timezone: string;
  status: string;
  roles: string[];
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: UserResponse;
}

export interface SessionResponse {
  id: string;
  ipAddress: string;
  userAgent: string;
  device: string;
  lastActive: string;
  expiredAt: string;
}

// ---------------------------------------------------------------------------
// Helper: map backend UserResponse → store-compatible User
// ---------------------------------------------------------------------------

export function mapUserResponseToStoreUser(res: UserResponse): {
  id: string;
  name: string;
  email: string;
  role: Role;
  roles: Role[];
  avatarUrl?: string;
} {
  const roles = res.roles as Role[];
  return {
    id: res.id,
    name: res.name,
    email: res.email,
    role: roles[0] ?? 'student',
    roles,
    avatarUrl: res.picture ?? undefined,
  };
}
