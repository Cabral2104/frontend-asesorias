export interface Usuario {
  id: number;
  nombre_completo: string;
  email: string;
  rol: 'Estudiante' | 'Asesor' | 'Admin';
  is_active: boolean;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  rol: string;
  nombre: string;
  email: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  nombre_completo: string;
  email: string;
  password: string;
}