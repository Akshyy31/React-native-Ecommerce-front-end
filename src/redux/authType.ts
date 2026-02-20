export interface User {
  username: string;
  first_name: string;
  role: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isInitializing: boolean;   // only for splash
  isAuthLoading: boolean;    
  error: string | null;
}

export interface LoginPayload {
  username: string;
  password: string;
}
