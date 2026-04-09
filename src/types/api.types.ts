// ---------------------------------------------------------------------------
// Generic API response envelope (matches backend ApiResponse<T>)
// ---------------------------------------------------------------------------

export interface ApiErrorDetails {
  code: string;
  message: string;
  detail?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  error?: ApiErrorDetails;
  timestamp: string;
}

// ---------------------------------------------------------------------------
// Backend error codes → human-readable Indonesian messages
// ---------------------------------------------------------------------------

export const ERROR_MESSAGES: Record<string, string> = {
  // Auth
  'SE-AUT-001': 'Email atau password salah.',
  'SE-AUT-002': 'Sesi Anda telah berakhir. Silakan login kembali.',
  'SE-AUT-003': 'Akun Anda tidak aktif. Hubungi administrator.',
  'SE-AUT-004': 'Email sudah terdaftar. Gunakan email lain.',
  'SE-AUT-005': 'Link reset password tidak valid atau sudah kedaluwarsa.',
  'SE-AUT-006': 'Password saat ini salah.',

  // Common
  'SE-CMN-001': 'Data yang dikirim tidak valid.',
  'SE-CMN-002': 'Data tidak ditemukan.',
  'SE-CMN-003': 'Data sudah ada.',
  'SE-CMN-004': 'Anda tidak memiliki akses.',
  'SE-CMN-005': 'Terjadi kesalahan pada server. Coba lagi nanti.',
  'SE-CMN-006': 'Validasi gagal. Periksa kembali data Anda.',
  'SE-CMN-007': 'Referensi circular terdeteksi.',

  // Organization
  'SE-ORG-001': 'Organisasi tidak ditemukan.',

  // Exam
  'SE-EXM-001': 'Ujian tidak ditemukan.',
  'SE-EXM-002': 'Ujian sedang aktif dan tidak bisa diubah.',
};
