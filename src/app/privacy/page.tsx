
"use client"

import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, FileText } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <div className="text-center mb-12 space-y-4">
           <ShieldCheck className="h-16 w-16 text-primary mx-auto" />
           <h1 className="text-4xl font-headline font-bold">Privacy Policy</h1>
           <p className="text-muted-foreground">Transparency is our core principle.</p>
        </div>

        <Card className="border-border/40">
           <CardContent className="p-8 prose prose-invert max-w-none space-y-8">
              <section className="space-y-4">
                 <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    1. Data Collection
                 </h2>
                 <p className="text-muted-foreground">
                    VaultMod collects minimal data necessary to provide mod access. This includes your email address used during authentication and technical logs related to APK downloads for security purposes.
                 </p>
              </section>

              <section className="space-y-4">
                 <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    2. Mod Safety
                 </h2>
                 <p className="text-muted-foreground">
                    Every APK uploaded to VaultMod is scanned for malicious intent. However, as these are modified applications, we recommend using them on secondary devices or virtual environments.
                 </p>
              </section>

              <section className="space-y-4">
                 <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    3. User Conduct
                 </h2>
                 <p className="text-muted-foreground">
                    Users found abusing the platform, scraping catalog data, or uploading malicious feedback will be subject to account blocking (48 hours) or permanent bans.
                 </p>
              </section>

              <section className="space-y-4">
                 <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    4. Third-Party Services
                 </h2>
                 <p className="text-muted-foreground">
                    We use Google Authentication to simplify sign-in processes. Please refer to Google's Privacy Policy for more information on how they handle your data.
                 </p>
              </section>

              <div className="pt-8 border-t border-border/40 text-sm text-muted-foreground">
                 Last updated: {new Date().toLocaleDateString()}
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
