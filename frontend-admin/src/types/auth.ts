export interface User {
  id: string
  email: string
  phone?: string
  full_name?: string
  role: string
  is_active: boolean
  is_verified: boolean
  two_factor_enabled: boolean
}

export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  phone?: string
  full_name?: string
}

export interface TokenResponse {
  access_token: string
  refresh_token: string
  token_type: string
}

