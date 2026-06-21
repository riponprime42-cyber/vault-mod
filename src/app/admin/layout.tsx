
"use client"

import { AuthGuard } from '@/components/auth-guard';
import { Navbar } from '@/components/navbar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Upload, Users, MessageSquare, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Upload Mod', href: '/admin/upload', icon: Upload },
    { name: 'User Management', href: '/admin/users', icon: Users },
    { name: 'Feedback Hub', href: '/admin/feedback', icon: MessageSquare },
  ];

  return (
    <AuthGuard adminOnly>
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64 space-y-2">
             <div className="px-3 py-2">
                <h2 className="mb-2 px-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Admin Control
                </h2>
                <div className="space-y-1">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all group",
                          isActive 
                            ? "bg-primary text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]" 
                            : "text-muted-foreground hover:bg-card hover:text-foreground"
                        )}
                      >
                        <item.icon className={cn("h-4 w-4", isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
                        {item.name}
                        {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
                      </Link>
                    );
                  })}
                </div>
             </div>
          </aside>
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
