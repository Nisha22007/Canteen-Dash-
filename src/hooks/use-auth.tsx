'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User } from 'firebase/auth';
import type { AuthContextType } from '@/lib/types';
import { useRouter, usePathname } from 'next/navigation';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock User object
const mockUser: User = {
  uid: 'mock-user-123',
  displayName: 'Mario',
  email: 'mario@mushroom.kingdom',
  photoURL: 'https://picsum.photos/seed/mario/100/100',
  providerId: 'google.com',
  emailVerified: true,
  isAnonymous: false,
  metadata: {},
  providerData: [],
  refreshToken: '',
  tenantId: null,
  delete: async () => {},
  getIdToken: async () => 'mock-token',
  getIdTokenResult: async () => ({
    token: 'mock-token',
    authTime: new Date().toISOString(),
    issuedAtTime: new Date().toISOString(),
    expirationTime: new Date().toISOString(),
    signInProvider: 'google.com',
    signInSecondFactor: null,
    claims: {},
  }),
  reload: async () => {},
  toJSON: () => ({}),
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Simulate checking auth state
    const sessionUser = sessionStorage.getItem('canteen-dash-user');
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const signInWithGoogle = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser(mockUser);
    sessionStorage.setItem('canteen-dash-user', JSON.stringify(mockUser));
    setLoading(false);
    // Redirect to the page the user was trying to access, or default to student page
    const intendedRoute = sessionStorage.getItem('intended-route') || '/student';
    router.push(intendedRoute);
    sessionStorage.removeItem('intended-route');
  };

  const logout = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setUser(null);
    sessionStorage.removeItem('canteen-dash-user');
    setLoading(false);
    router.push('/login');
  };

  const authGuard = () => {
    if (!loading && !user && pathname !== '/login' && pathname !== '/') {
        sessionStorage.setItem('intended-route', pathname);
        router.push('/login');
    }
  }

  useEffect(() => {
    authGuard();
  }, [user, loading, pathname]);

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
