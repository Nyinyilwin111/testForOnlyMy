export interface User {
  id: string;
  fullName: string;
  email: string;
  enabled: boolean;
  roles: Role[];
}

export interface Role {
  id: number;
  name: string;
  description: string;
  permissions: Permission[];
}

export interface Permission {
  id: number;
  name: string;
  description: string;
}

export interface LoginRequest {
  fullName: string;
  password: string;
}

export interface SignupRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface JwtResponse {
  token: string;
  id: number;
  fullName: string;
  email: string;
  roles: Role[];
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (fullName: string, password: string) => Promise<void>;
  signup: (userData: SignupRequest) => Promise<void>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
  loading: boolean; // <-- add this
}
