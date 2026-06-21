
"use client"

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Sparkles, Loader2, FileCode } from 'lucide-react';
import { autoGenerateApkDescription } from '@/ai/flows/auto-generate-apk-description';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const { addAPK } = useAppStore();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: '',
    filename: '',
    version: '',
    category: 'Tools',
    description: '',
    features: '',
    imageUrl: '',
    downloadUrl: '#'
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAI = async () => {
    if (!formData.filename) {
      toast({ title: "Filename required", description: "Please enter a filename for AI analysis.", variant: "destructive" });
      return;
    }
    
    setIsGenerating(true);
    try {
      const result = await autoGenerateApkDescription({
        apkFilename: formData.filename,
        apkMetadata: formData.name + " " + formData.category
      });
      
      setFormData(prev => ({
        ...prev,
        description: result.description,
        features: result.featuresSummary
      }));
      
      toast({ title: "AI Generation Success", description: "Metadata populated from filename analysis." });
    } catch (error) {
      toast({ title: "AI Failed", description: "Could not generate description.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newApk = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      uploadDate: new Date().toISOString()
    };
    addAPK(newApk);
    toast({ title: "Mod Uploaded", description: "Your APK is now live in the catalog." });
    router.push('/');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-headline font-bold">Upload New Mod</h1>
        <p className="text-muted-foreground">Add high-performance applications to the vault</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6 bg-card p-6 rounded-2xl border border-border">
          <div className="space-y-4">
            <h2 className="text-lg font-headline font-bold border-b border-border pb-2">Basic Information</h2>
            
            <div className="space-y-2">
              <Label htmlFor="name">Application Name</Label>
              <Input 
                id="name" 
                placeholder="e.g. Spotify Premium Mod" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="version">Version</Label>
                <Input 
                  id="version" 
                  placeholder="e.g. 1.0.4" 
                  value={formData.version}
                  onChange={e => setFormData({...formData, version: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tools">Tools</SelectItem>
                    <SelectItem value="Games">Games</SelectItem>
                    <SelectItem value="Social">Social</SelectItem>
                    <SelectItem value="Editing">Editing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filename">APK Filename (for AI)</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <FileCode className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="filename" 
                    placeholder="e.g. netflix_unlocked_v8.apk" 
                    className="pl-10"
                    value={formData.filename}
                    onChange={e => setFormData({...formData, filename: e.target.value})}
                    required
                  />
                </div>
                <Button 
                  type="button" 
                  variant="secondary" 
                  onClick={handleGenerateAI}
                  disabled={isGenerating}
                  className="shrink-0"
                >
                  {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2 text-primary" />}
                  AI Magic
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">Thumbnail URL</Label>
              <Input 
                id="imageUrl" 
                placeholder="https://..." 
                value={formData.imageUrl}
                onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6 bg-card p-6 rounded-2xl border border-border">
          <div className="space-y-4">
            <h2 className="text-lg font-headline font-bold border-b border-border pb-2">Content Details</h2>
            
            <div className="space-y-2">
              <Label htmlFor="description">AI Generated Description</Label>
              <Textarea 
                id="description" 
                rows={5} 
                className="resize-none"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="features">Key Mod Features (One per line)</Label>
              <Textarea 
                id="features" 
                rows={4} 
                className="resize-none"
                placeholder="- Feature 1\n- Feature 2"
                value={formData.features}
                onChange={e => setFormData({...formData, features: e.target.value})}
                required 
              />
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-12 text-lg">
              <Upload className="mr-2 h-5 w-5" />
              Publish Mod APK
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
