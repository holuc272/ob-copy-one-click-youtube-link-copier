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
export function InstallPanel() {
  const [copied, setCopied] = useState(false)
  const handleTestCopy = () => {
    const testUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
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
          <div className="group relative flex items-center justify-between p-4 border rounded-lg bg-secondary/50">
            <div>
              <p className="font-semibold text-foreground">A Great Video Title - Test Me!</p>
              <p className="text-sm text-muted-foreground">Some Channel • 1M views</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-4"
              onClick={handleTestCopy}
            >
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg font-semibold">How to Install</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 text-base text-muted-foreground">
              <p>
                <span className="font-bold text-foreground">1. Download:</span> Currently, OB-COPY is not on the Chrome Web Store. You'll need to load it manually. (A "Download .zip" button would go here).
              </p>
              <p>
                <span className="font-bold text-foreground">2. Unzip:</span> Unzip the downloaded file into a folder you won't delete.
              </p>
              <p>
                <span className="font-bold text-foreground">3. Load in Chrome:</span>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Open Chrome and go to <code className="bg-muted px-1 py-0.5 rounded">chrome://extensions</code></li>
                  <li>Enable "Developer mode" in the top right.</li>
                  <li>Click "Load unpacked" and select the folder you unzipped.</li>
                </ul>
              </p>
              <p>
                <span className="font-bold text-foreground">4. Done!</span> Go to YouTube and hover over any video title to see the copy icon.
              </p>
              <Button variant="outline" asChild>
                <a href="https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked" target="_blank" rel="noopener noreferrer">
                  Official Google Guide <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}