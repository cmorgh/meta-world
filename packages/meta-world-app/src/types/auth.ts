/**
 * Authentication and user types
 */

export interface User {
  id: string;
  email: string;
  username: string;
  role: 'admin' | 'council' | 'user';
  createdAt: Date;
  lastLoginAt?: Date;
  isActive: boolean;
}

export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  userAgent?: string;
  ipAddress?: string;
}

export interface AuthState {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}