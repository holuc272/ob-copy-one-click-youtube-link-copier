import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Check, ExternalLink } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { motion } from "framer-motion"
interface InstallPanelProps {
  settings: {
    includeTimestamp: boolean;
  };
}
export function InstallPanel({ settings }: InstallPanelProps) {
  const [copied, setCopied] = useState(false)
  const handleTestCopy = () => {
    let testUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    if (settings.includeTimestamp) {
      testUrl += "&t=62s";
    }
    navigator.clipboard.writeText(testUrl).then(() => {
      setCopied(true)
      toast.success("Test link copied to clipboard!")
      setTimeout(() => setCopied(false), 2000)
    }).catch(err => {
      toast.error("Failed to copy link.")
      console.error("Failed to copy:", err)
    })
  }
  return (
    <div className="w-full space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Test Drive</CardTitle>
          <CardDescription>
            See how OB-COPY works right here. Hover over the video title below and click the icon.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="group relative flex items-center justify-between p-4 border rounded-lg bg-secondary/50 overflow-hidden">
            <div>
              <p className="font-semibold text-foreground">A Great Video Title - Test Me!</p>
              <p className="text-sm text-muted-foreground">Some Channel • 1M views</p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileHover={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute right-4"
            >
              <Button
                size="icon"
                variant="ghost"
                className="transition-transform active:scale-90"
                onClick={handleTestCopy}
              >
                {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg font-semibold">How to Install</AccordionTrigger>
          <AccordionContent>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 text-base text-muted-foreground pt-2">
                <p>
                  <span className="font-bold text-foreground">1. Build the extension:</span> Run <code className="bg-muted px-1.5 py-1 rounded">bun run build</code> in your terminal. This creates a `dist` folder.
                </p>
                <p>
                  <span className="font-bold text-foreground">2. Load in Chrome:</span>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Open Chrome and go to <code className="bg-muted px-1.5 py-1 rounded">chrome://extensions</code></li>
                    <li>Enable "Developer mode" in the top right.</li>
                    <li>Click "Load unpacked" and select the `dist` folder from this project.</li>
                  </ul>
                </p>
                <p>
                  <span className="font-bold text-foreground">3. Done!</span> Go to YouTube and hover over any video title to see the copy icon.
                </p>
                <Button variant="outline" asChild>
                  <a href="https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked" target="_blank" rel="noopener noreferrer">
                    Official Google Guide <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </motion.div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="text-lg font-semibold">Troubleshooting</AccordionTrigger>
          <AccordionContent>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 text-base text-muted-foreground pt-2">
                <p><span className="font-bold text-foreground">Icon not showing up?</span> Try reloading the YouTube tab. If that doesn't work, re-load the extension from the `chrome://extensions` page.</p>
                <p><span className="font-bold text-foreground">Copying doesn't work?</span> Ensure you are on a secure (HTTPS) page. The Clipboard API requires it.</p>
              </div>
            </motion.div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}