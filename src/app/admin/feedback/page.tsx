
"use client"

import { useAppStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Calendar, User } from 'lucide-react';

export default function FeedbackHubPage() {
  const { feedbacks } = useAppStore();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-headline font-bold">Feedback Hub</h1>
        <p className="text-muted-foreground">Community suggestions and bug reports</p>
      </div>

      {feedbacks.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {feedbacks.map((fb) => (
            <Card key={fb.id} className="border-border/40">
              <CardHeader className="pb-2 border-b border-border/20">
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2 text-primary">
                      <User className="h-4 w-4" />
                      <span className="font-bold">{fb.email}</span>
                   </div>
                   <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {new Date(fb.date).toLocaleDateString()}
                   </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-foreground leading-relaxed italic">"{fb.message}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
          <MessageSquare className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-xl font-headline font-bold">Inbox Empty</h3>
          <p className="text-muted-foreground">No feedback submissions found yet.</p>
        </div>
      )}
    </div>
  );
}
