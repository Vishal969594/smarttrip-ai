export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export interface AuthSuccessResponse {
  token: string;
  user: AuthUser;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}
