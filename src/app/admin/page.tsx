
"use client"

import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Users, MessageSquare, Download } from 'lucide-react';

export default function AdminDashboard() {
  const { apks, users, feedbacks } = useAppStore();

  const stats = [
    { name: 'Total Mods', value: apks.length, icon: Package, color: 'text-primary' },
    { name: 'Site Visitors', value: users.length, icon: Users, color: 'text-blue-500' },
    { name: 'User Feedback', value: feedbacks.length, icon: MessageSquare, color: 'text-orange-500' },
    { name: 'Est. Downloads', value: apks.length * 12, icon: Download, color: 'text-green-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-headline font-bold">System Overview</h1>
        <p className="text-muted-foreground">Monitor performance and platform growth</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-border/40">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase">{stat.name}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-headline font-bold tracking-tight">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-border/40">
           <CardHeader>
              <CardTitle className="text-lg font-headline">Recent Activity</CardTitle>
           </CardHeader>
           <CardContent className="space-y-4">
              {apks.slice(0, 5).map(apk => (
                <div key={apk.id} className="flex items-center justify-between text-sm p-3 rounded-lg bg-card/50">
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span>Uploaded <strong>{apk.name}</strong></span>
                   </div>
                   <span className="text-muted-foreground text-xs">{new Date(apk.uploadDate).toLocaleDateString()}</span>
                </div>
              ))}
           </CardContent>
        </Card>
        
        <Card className="border-border/40">
           <CardHeader>
              <CardTitle className="text-lg font-headline">Recent Users</CardTitle>
           </CardHeader>
           <CardContent className="space-y-4">
              {users.slice(-5).reverse().map(user => (
                <div key={user.id} className="flex items-center justify-between text-sm p-3 rounded-lg bg-card/50">
                   <div className="flex items-center gap-3">
                      <div className={cn("w-2 h-2 rounded-full", user.status === 'active' ? 'bg-green-500' : 'bg-destructive')} />
                      <span>{user.email}</span>
                   </div>
                   <span className="text-muted-foreground text-xs font-bold uppercase">{user.status}</span>
                </div>
              ))}
           </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';
