
"use client"

import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AlertCircle, Ban } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AuthGuard({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Handle Banned state
  if (user?.status === 'banned') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="max-w-md w-full text-center space-y-6 bg-card border border-destructive/20 p-8 rounded-2xl shadow-2xl">
          <div className="mx-auto bg-destructive/10 w-16 h-16 rounded-full flex items-center justify-center">
            <Ban className="h-8 w-8 text-destructive" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-headline font-bold">Account Banned</h1>
            <p className="text-muted-foreground">Your account has been permanently banned for violating our community guidelines. Please sign in with another account.</p>
          </div>
          <Button onClick={logout} className="w-full">Sign in with another account</Button>
        </div>
      </div>
    );
  }

  // Handle Blocked state
  if (user?.status === 'blocked') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="max-w-md w-full text-center space-y-6 bg-card border border-orange-500/20 p-8 rounded-2xl shadow-2xl">
          <div className="mx-auto bg-orange-500/10 w-16 h-16 rounded-full flex items-center justify-center">
            <AlertCircle className="h-8 w-8 text-orange-500" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-headline font-bold">Access Restricted</h1>
            <p className="text-muted-foreground">Your account has been temporarily blocked. Please wait 48 hours before attempting to access VaultMod again.</p>
          </div>
          <Button variant="outline" onClick={logout} className="w-full">Logout</Button>
        </div>
      </div>
    );
  }

  if (adminOnly && !user?.isAdmin) {
    router.replace('/');
    return null;
  }

  if (!user && pathname !== '/auth' && pathname !== '/' && pathname !== '/privacy' && pathname !== '/feedback') {
    router.replace('/auth');
    return null;
  }

  return <>{children}</>;
}
