
"use client"

import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Shield, LayoutDashboard, LogOut, Package, Users, MessageSquare } from 'lucide-react';

export function Navbar() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="font-headline font-bold text-xl tracking-tight hidden sm:inline-block">
              Vault<span className="text-primary">Mod</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Catalog</Link>
            <Link href="/privacy" className="text-sm font-medium hover:text-primary transition-colors">Privacy</Link>
            <Link href="/feedback" className="text-sm font-medium hover:text-primary transition-colors">Feedback</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isAdmin && (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
                <Link href="/admin"><LayoutDashboard className="h-4 w-4 mr-2" /> Admin Panel</Link>
              </Button>
            </div>
          )}

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:inline-block truncate max-w-[150px]">
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Button>
            </div>
          ) : (
            <Button size="sm" asChild className="bg-primary hover:bg-primary/90">
              <Link href="/auth">Sign In</Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
