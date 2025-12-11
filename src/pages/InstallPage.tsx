import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Check, ExternalLink, DownloadCloud, MousePointerClick, Youtube } from "lucide-react"
import { useState } from "react"
import { toast, Toaster } from "sonner"
import { motion } from "framer-motion"
import { NavigationHeader } from "@/components/NavigationHeader"
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
export function InstallPage() {
  const [copied, setCopied] = useState(false)
  const handleTestCopy = () => {
    const testUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=62s"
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
    <>
      <NavigationHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 md:py-24">
          <motion.div
            className="max-w-3xl mx-auto space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-balance">Install & Usage Guide</h1>
              <p className="text-lg text-muted-foreground">Get OB-COPY running in under a minute.</p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle>Test Drive</CardTitle>
                  <CardDescription>
                    See how OB-COPY works right here. Hover over the video title below and click the icon that appears.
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
                      className="absolute right-4 opacity-0 group-hover:opacity-100"
                    >
                      <Button
                        size="icon"
                        variant="ghost"
                        className="transition-transform active:scale-90 bg-background/50 hover:bg-background rounded-full"
                        onClick={handleTestCopy}
                      >
                        {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-xl font-semibold">How to Install</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-6 text-base text-muted-foreground pt-2">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 center w-10 h-10 rounded-full bg-primary/10 text-primary"><DownloadCloud className="w-5 h-5" /></div>
                        <div>
                          <h3 className="font-bold text-foreground">1. Build the extension</h3>
                          <p>Run <code className="bg-muted px-1.5 py-1 rounded">bun run build</code> in your terminal. This creates a `dist` folder with all the necessary files.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 center w-10 h-10 rounded-full bg-primary/10 text-primary"><MousePointerClick className="w-5 h-5" /></div>
                        <div>
                          <h3 className="font-bold text-foreground">2. Load in Chrome</h3>
                          <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Open Chrome and go to <code className="bg-muted px-1.5 py-1 rounded">chrome://extensions</code></li>
                            <li>Enable "Developer mode" in the top right.</li>
                            <li>Click "Load unpacked" and select the `dist` folder from this project.</li>
                          </ul>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 center w-10 h-10 rounded-full bg-primary/10 text-primary"><Youtube className="w-5 h-5" /></div>
                        <div>
                          <h3 className="font-bold text-foreground">3. Done!</h3>
                          <p>Go to YouTube and hover over any video title to see the copy icon appear. Enjoy one-click copying!</p>
                        </div>
                      </div>
                      <Button variant="outline" asChild>
                        <a href="https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked" target="_blank" rel="noopener noreferrer">
                          Official Google Guide <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-xl font-semibold">Troubleshooting</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 text-base text-muted-foreground pt-2">
                      <p><span className="font-bold text-foreground">Icon not showing up?</span> Try reloading the YouTube tab. If that doesn't work, go to `chrome://extensions`, click the refresh icon on the OB-COPY card, and then refresh YouTube.</p>
                      <p><span className="font-bold text-foreground">Copying doesn't work?</span> Ensure you are on a secure (HTTPS) page. The Clipboard API requires it. Check the browser console on YouTube for any errors.</p>
                      <p><span className="font-bold text-foreground">Settings not updating?</span> After changing settings on the main page, make sure to reload your YouTube tab for them to take effect.</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Toaster richColors />
    </>
  )
}