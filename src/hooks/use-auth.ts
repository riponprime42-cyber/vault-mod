
"use client"

import { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';

export type AuthUser = {
  email: string;
  isAdmin: boolean;
  status: 'active' | 'blocked' | 'banned';
};

const ADMIN_EMAIL = 'riponprime42@gmail.com';
const ADMIN_PASS = 'alvikhan1234@';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { users, addUser } = useAppStore();

  useEffect(() => {
    const saved = localStorage.getItem('vaultmod-auth');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check status from store
      const storeUser = users.find(u => u.email === parsed.email);
      if (storeUser) {
        setUser({ ...parsed, status: storeUser.status });
      } else {
        setUser(parsed);
      }
    }
    setIsLoading(false);
  }, [users]);

  const login = (email: string, pass: string) => {
    let isAdmin = false;
    if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
      isAdmin = true;
    }
    
    // Check if user is blocked or banned in store
    const storeUser = users.find(u => u.email === email);
    const status = storeUser?.status || 'active';

    const newUser: AuthUser = { email, isAdmin, status };
    setUser(newUser);
    addUser(email);
    localStorage.setItem('vaultmod-auth', JSON.stringify(newUser));
    return { success: true, status };
  };

  const loginGoogle = () => {
    // Mocking Google login for riponprime if chosen
    const email = 'riponprime42@gmail.com'; 
    return login(email, ADMIN_PASS);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vaultmod-auth');
  };

  return { user, login, loginGoogle, logout, isLoading, isAdmin: user?.isAdmin };
}
