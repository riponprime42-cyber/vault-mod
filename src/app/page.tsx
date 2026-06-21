
"use client"

import { Navbar } from '@/components/navbar';
import { useAppStore } from '@/lib/store';
import { AuthGuard } from '@/components/auth-guard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Search, LayoutGrid, List, Package, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import Image from 'next/image';

export default function CatalogPage() {
  const { apks } = useAppStore();
  const [search, setSearch] = useState('');

  const filteredApks = apks.filter(apk => 
    apk.name.toLowerCase().includes(search.toLowerCase()) || 
    apk.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <header className="py-12 bg-gradient-to-b from-primary/10 to-transparent">
          <div className="container mx-auto px-4 text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-headline font-bold gradient-text">Elite Mod Repository</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Access the world's most premium modded applications with one-click secure downloads.
            </p>
            
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search mods, categories, or tools..." 
                className="pl-11 h-12 bg-card/50 backdrop-blur border-primary/20 focus:border-primary transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-headline font-bold flex items-center gap-2">
              <LayoutGrid className="h-5 w-5 text-primary" />
              Available Mods
            </h2>
            <div className="flex items-center gap-2">
               <span className="text-sm text-muted-foreground">{filteredApks.length} apps found</span>
            </div>
          </div>

          {filteredApks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredApks.map((apk) => (
                <Card key={apk.id} className="group overflow-hidden border-border/40 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)]">
                  <div className="relative h-48 w-full">
                    <Image 
                      src={apk.imageUrl || 'https://picsum.photos/seed/apk/400/300'} 
                      alt={apk.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-60" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-primary/90 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                        {apk.category}
                      </span>
                    </div>
                  </div>
                  <CardHeader className="space-y-1">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl font-headline line-clamp-1">{apk.name}</CardTitle>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">v{apk.version}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{apk.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                       <p className="text-[10px] uppercase font-bold text-muted-foreground">Key Features:</p>
                       <ul className="text-xs text-muted-foreground space-y-1">
                          {apk.features.split('\n').slice(0, 3).map((f, i) => (
                            <li key={i} className="flex items-center gap-1">
                              <span className="w-1 h-1 bg-primary rounded-full" /> {f.replace('- ', '')}
                            </li>
                          ))}
                       </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button className="w-full bg-accent hover:bg-accent/90 group" asChild>
                      <a href={apk.downloadUrl} download>
                        <Download className="h-4 w-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
                        Download APK
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed border-border rounded-3xl">
              <Package className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-headline font-bold">No mods found</h3>
              <p className="text-muted-foreground">Try adjusting your search query.</p>
            </div>
          )}
        </main>

        <footer className="border-t border-border mt-20 py-12 bg-card/20">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                <span className="font-headline font-bold text-xl">VaultMod</span>
              </div>
              <p className="text-sm text-muted-foreground">Premium APK catalog with cutting-edge security and instant delivery.</p>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/" className="hover:text-primary transition-colors">Mod Catalog</a></li>
                <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="/feedback" className="hover:text-primary transition-colors">Submit Feedback</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-4">Support</h4>
              <p className="text-sm text-muted-foreground mb-4">Facing issues? Contact our community via feedback portal.</p>
              <Button size="sm" variant="outline" asChild><a href="/feedback">Contact Support</a></Button>
            </div>
          </div>
          <div className="container mx-auto px-4 mt-12 pt-8 border-t border-border/40 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} VaultMod. All rights reserved.
          </div>
        </footer>
      </div>
    </AuthGuard>
  );
}
