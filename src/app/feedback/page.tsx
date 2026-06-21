
"use client"

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { useAuth } from '@/hooks/use-auth';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquareSend, Mail } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function FeedbackPage() {
  const { user } = useAuth();
  const { addFeedback } = useAppStore();
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ title: "Authentication required", description: "Please sign in to submit feedback.", variant: "destructive" });
      router.push('/auth');
      return;
    }
    
    setIsSubmitting(true);
    const fb = {
      id: Math.random().toString(36).substr(2, 9),
      email: user.email,
      message,
      date: new Date().toISOString()
    };
    
    setTimeout(() => {
      addFeedback(fb);
      toast({ title: "Feedback Sent", description: "Thank you for helping us improve VaultMod!" });
      setMessage('');
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-20 max-w-2xl">
        <Card className="border-border/40 shadow-2xl">
          <CardHeader className="text-center space-y-2">
             <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <MessageSquareSend className="h-8 w-8 text-primary" />
             </div>
             <CardTitle className="text-3xl font-headline font-bold">Community Feedback</CardTitle>
             <CardDescription>Tell us what features you'd like to see next or report a bug.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label>Your Email</Label>
                <div className="p-3 bg-muted rounded-lg text-sm flex items-center gap-2 border border-border">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  {user?.email || "Sign in to identify yourself"}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="msg">Message</Label>
                <Textarea 
                  id="msg" 
                  placeholder="I would like to see a mod for..." 
                  className="min-h-[150px] resize-none border-border/60 focus:border-primary"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Submit Feedback"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
