import { useState, useEffect } from 'react'
import { Copy, Settings, Check, Link as LinkIcon, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Toaster, toast } from 'sonner'
import { InstallPanel } from '@/components/ui/InstallPanel'
// Mock settings hook for web UI. In the extension, this would use chrome.storage.
const useExtensionSettings = () => {
  const [settings, setSettings] = useState({
    includeTimestamp: false,
    useShortLink: false,
    analyticsOptIn: false,
  });
  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem('obcopy-settings');
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      }
    } catch (error) {
      console.error("Failed to load settings from localStorage", error);
    }
  }, []);
  const updateSetting = (key: keyof typeof settings, value: boolean) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    try {
      localStorage.setItem('obcopy-settings', JSON.stringify(newSettings));
      // In a real extension, we'd message the background script to update chrome.storage
      // chrome.runtime.sendMessage({ type: 'updateSettings', payload: newSettings });
    } catch (error) {
      console.error("Failed to save settings to localStorage", error);
    }
  };
  return { settings, updateSetting };
};
export function HomePage() {
  const { settings, updateSetting } = useExtensionSettings();
  const formatPreviewUrl = () => {
    let baseUrl = settings.useShortLink ? 'https://youtu.be/' : 'https://www.youtube.com/watch?v=';
    let videoId = 'dQw4w9WgXcQ';
    let timestamp = settings.includeTimestamp ? (settings.useShortLink ? '?t=62' : '&t=62s') : '';
    return `${baseUrl}${videoId}${timestamp}`;
  };
  const [previewUrl, setPreviewUrl] = useState(formatPreviewUrl());
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setPreviewUrl(formatPreviewUrl());
  }, [settings]);
  const handleCopyPreview = () => {
    navigator.clipboard.writeText(previewUrl).then(() => {
      setCopied(true);
      toast.success("Preview link copied!");
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      toast.error("Failed to copy link.");
      console.error("Failed to copy:", err);
    });
  };
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ThemeToggle className="absolute top-6 right-6" />
        <div className="py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3 space-y-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-obcopy flex items-center justify-center shadow-glow">
                <Copy className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-balance leading-tight animate-fade-in">
                Copy YouTube links in <span className="text-gradient">one click</span>.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-pretty animate-fade-in animation-delay-200">
                Stop right-clicking. OB-COPY adds a simple copy icon to every video, so you can grab the link instantly. Fast, simple, and open-source.
              </p>
              <div className="animate-fade-in animation-delay-400">
                <InstallPanel />
              </div>
            </div>
            <div className="lg:col-span-2 lg:sticky top-24 space-y-6 animate-fade-in animation-delay-600">
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    <span>Extension Settings</span>
                  </CardTitle>
                  <CardDescription>Customize your copy format. Changes apply instantly in the extension.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="short-link" className="flex flex-col space-y-1">
                      <span>Short Link Format</span>
                      <span className="font-normal leading-snug text-muted-foreground">
                        Use youtu.be links.
                      </span>
                    </Label>
                    <Switch
                      id="short-link"
                      checked={settings.useShortLink}
                      onCheckedChange={(val) => updateSetting('useShortLink', val)}
                    />
                  </div>
                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="timestamp" className="flex flex-col space-y-1">
                      <span>Include Timestamp</span>
                      <span className="font-normal leading-snug text-muted-foreground">
                        Append current video time (if available).
                      </span>
                    </Label>
                    <Switch
                      id="timestamp"
                      checked={settings.includeTimestamp}
                      onCheckedChange={(val) => updateSetting('includeTimestamp', val)}
                    />
                  </div>
                  <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="analytics" className="flex flex-col space-y-1">
                      <span>Enable Analytics</span>
                      <span className="font-normal leading-snug text-muted-foreground">
                        Help improve OB-COPY (anonymously).
                      </span>
                    </Label>
                    <Switch
                      id="analytics"
                      checked={settings.analyticsOptIn}
                      onCheckedChange={(val) => updateSetting('analyticsOptIn', val)}
                    />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Format Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 p-2 border rounded-md bg-secondary">
                    <div className="flex-shrink-0">
                        {settings.useShortLink ? <LinkIcon className="h-4 w-4 text-muted-foreground" /> : <Clock className="h-4 w-4 text-muted-foreground" />}
                    </div>
                    <p className="text-sm text-foreground truncate flex-1 font-mono">
                      {previewUrl}
                    </p>
                    <Button size="icon" variant="ghost" className="flex-shrink-0 h-8 w-8" onClick={handleCopyPreview}>
                      {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <footer className="text-center py-8 text-muted-foreground/80">
          <p>Built with ❤️ at Cloudflare</p>
        </footer>
      </div>
      <Toaster richColors closeButton />
    </>
  );
}