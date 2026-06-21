
"use client"

import { useAppStore } from '@/lib/store';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Ban, ShieldCheck, ShieldAlert, UserX } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function UsersManagementPage() {
  const { users, updateUserStatus } = useAppStore();

  const handleAction = (email: string, status: 'active' | 'blocked' | 'banned') => {
    updateUserStatus(email, status);
    toast({ 
      title: `User ${status}`, 
      description: `Account for ${email} has been updated.`,
      variant: status === 'active' ? 'default' : 'destructive'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-headline font-bold">User Traffic Manager</h1>
        <p className="text-muted-foreground">Monitor and manage access permissions for all visitors</p>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[300px]">User Email</TableHead>
              <TableHead>Last Activity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length > 0 ? (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.email}</TableCell>
                  <TableCell className="text-muted-foreground">{new Date(user.lastSeen).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'active' ? 'default' : user.status === 'blocked' ? 'secondary' : 'destructive'} className="uppercase">
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    {user.status !== 'active' && (
                      <Button size="sm" variant="outline" onClick={() => handleAction(user.email, 'active')}>
                        <ShieldCheck className="h-4 w-4 mr-1 text-green-500" /> Unblock
                      </Button>
                    )}
                    {user.status === 'active' && (
                      <Button size="sm" variant="outline" onClick={() => handleAction(user.email, 'blocked')}>
                        <ShieldAlert className="h-4 w-4 mr-1 text-orange-500" /> Block
                      </Button>
                    )}
                    {user.status !== 'banned' && (
                      <Button size="sm" variant="destructive" onClick={() => handleAction(user.email, 'banned')}>
                        <Ban className="h-4 w-4 mr-1" /> Ban
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">No users registered.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
