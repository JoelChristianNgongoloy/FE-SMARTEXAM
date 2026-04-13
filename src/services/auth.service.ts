import { api } from '@/lib/api';
import type { ApiResponse } from '@/types/api.types';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RefreshTokenRequest,
  UserResponse,
} from '@/types/auth.types';

const AUTH_PREFIX = 'v1/auth';

// ---------------------------------------------------------------------------
// Public endpoints (no token required)
// ---------------------------------------------------------------------------

export async function register(data: RegisterRequest): Promise<void> {
  await api.post(`${AUTH_PREFIX}/register`, { json: data });
}

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const res = await api
    .post(`${AUTH_PREFIX}/login`, { json: data })
    .json<ApiResponse<LoginResponse>>();
  return res.data;
}

export async function refreshToken(data: RefreshTokenRequest): Promise<LoginResponse> {
  const res = await api
    .post(`${AUTH_PREFIX}/refresh-token`, { json: data })
    .json<ApiResponse<LoginResponse>>();
  return res.data;
}

// ---------------------------------------------------------------------------
// Protected endpoints (token required)
// ---------------------------------------------------------------------------

export async function logout(): Promise<void> {
  await api.post(`${AUTH_PREFIX}/logout`);
}

export async function getProfile(): Promise<UserResponse> {
  const res = await api
    .get(`${AUTH_PREFIX}/me`)
    .json<ApiResponse<UserResponse>>();
  return res.data;
}
