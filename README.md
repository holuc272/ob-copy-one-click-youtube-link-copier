# OB-COPY — One-Click YouTube Link Copier
[![Deploy to Cloudflare Workers](https://developers.cloudflare.com/workers/images/deploy-to-workers-dark.svg)](https://deploy.workers.cloudflare.com/deploy?url=https://github.com/cloudflare/workers-sdk/tree/main/templates/worker-vite-react)
## Description
OB-COPY is a tiny, delightfully polished Chrome Extension with a companion settings page that enables users to copy YouTube video links with one click from search results, browse lists, and related videos. When hovering over a video title, a subtle copy icon appears next to it. A single click copies the canonical video URL to the clipboard—no right-clicking or context menus required.
The extension is resilient to YouTube's dynamic single-page application (SPA) DOM changes, using MutationObserver and robust selectors. It provides immediate visual feedback with micro-toasts and icon animations. Users can customize behavior via the settings page, including options to append timestamps, use short `youtu.be` links, and opt-in to anonymized analytics sent to a Cloudflare Workers endpoint.
The companion web UI is a beautiful, responsive settings dashboard built with modern React components, allowing users to toggle preferences, view install instructions, test functionality, and access a changelog.
## Key Features
- **One-Click Copying**: Hover over video titles in YouTube search, results, or related lists to reveal a copy icon. Click to instantly copy the video URL.
- **Smart Formatting**: Optional inclusion of current video timestamps or short `youtu.be` links.
- **Visual Feedback**: Subtle animations, ephemeral toasts, and icon state changes for a delightful user experience.
- **Resilient Detection**: Handles YouTube's dynamic DOM with MutationObserver and fallback selectors (e.g., `#video-title`, `href*='/watch?v='`).
- **Privacy-Focused Analytics**: Opt-in event logging (video ID and anonymized data only) via Cloudflare Workers.
- **Beautiful Settings Page**: Intuitive UI with toggles, previews, test sandbox, and step-by-step installation guides.
- **Mobile-Responsive**: Works seamlessly across devices, with touch-friendly interactions.
- **Production-Ready**: Zero runtime errors, accessible, performant, and follows best practices for Chrome extensions.
## Technology Stack
- **Frontend**: React 18, React Router 6, shadcn/ui (Radix UI primitives), Tailwind CSS 3, Framer Motion (animations), Lucide React (icons), Sonner (toasts), Recharts (charts).
- **Build Tools**: Vite (fast bundling), TypeScript (type safety).
- **Backend**: Cloudflare Workers (Hono for API routes, CORS-enabled endpoints for analytics).
- **Extension-Specific**: WebExtension Polyfill (cross-browser API consistency), Chrome Storage API (local settings persistence).
- **Deployment**: Cloudflare Pages (static UI), Cloudflare Workers (API), Chrome Web Store (extension packaging).
## Quick Start
1.  **Clone the Repository**:
    ```
    git clone <repository-url>
    cd ob-copy
    ```
2.  **Install Dependencies** (using Bun):
    ```
    bun install
    ```
3.  **Run Development Server**:
    ```
    bun run dev
    ```
    The app will be available at `http://localhost:3000`. The settings page serves as the primary interface for testing and configuration.
4.  **Build for Production**:
    ```
    bun run build
    ```
    This command builds both the web application and the extension files into the `dist` directory.
## Multi-Page Settings UI
The settings dashboard is a full web application with multiple pages:
-   **Home (`/`)**: The main landing page with the hero introduction and core extension settings.
-   **Install & Usage (`/install`)**: A detailed guide on how to load the extension, test its functionality, and troubleshoot common issues.
-   **Analytics (`/analytics`)**: A dashboard (with mock data) showing usage statistics like popular link formats and copy trends.
You can access the settings page by clicking the OB-COPY icon in your Chrome extensions toolbar.
## Installation for Chrome Extension
### Load Unpacked Extension (Development)
1.  Open Chrome and navigate to `chrome://extensions/`.
2.  Enable "Developer mode" in the top-right.
3.  Click "Load unpacked" and select the `dist` folder from the project root (after running `bun run build`).
4.  Navigate to YouTube (`https://www.youtube.com`) and test: Search for videos, hover over titles, and click the copy icon.
5.  Settings changes on the web page sync via `chrome.storage.local`—reload the YouTube tab to see changes take effect.
## Advanced Features
-   **Timestamp Copying**: On a YouTube watch page (`/watch?v=...`), if "Include Timestamp" is enabled, the extension will append the current video time to the copied URL (e.g., `&t=123s`).
-   **Short Links**: Toggling "Short Link Format" will generate a `youtu.be/VIDEO_ID` link, which is cleaner for sharing.
-   **Analytics (Opt-In)**: When enabled, each copy action sends a minimal, anonymized POST request to our Cloudflare Worker: `{ videoId, format, timestampIncluded }`. This helps us understand usage patterns and improve the extension without collecting personal data.
## Troubleshooting
-   **Icon Not Appearing**:
    -   Ensure the extension is enabled in `chrome://extensions`.
    -   Reload the YouTube page. YouTube is a single-page app, and sometimes a hard refresh is needed.
    -   Check the browser's developer console on a YouTube page for any errors from the content script.
    -   YouTube's HTML structure can change. The selectors in `content-script.ts` may need to be updated in a future release.
-   **Copying Fails**:
    -   The Clipboard API requires a secure context (HTTPS) and must be triggered by a user gesture (like a click). Our implementation ensures this. If it fails, check the console for permission errors.
-   **Settings Not Syncing**:
    -   Make sure you have reloaded the YouTube tab after changing settings on the web page.
## Extension Packaging for Chrome Web Store
1.  **Build the extension assets**:
    ```
    bun run build
    ```
2.  **Create a ZIP file**: Compress the entire `dist` folder into a single ZIP file. Make sure `manifest.json` is at the root of the zip.
3.  **Upload to Developer Dashboard**: Upload the ZIP file to the Chrome Web Store Developer Dashboard for review and publishing.
4.  **Permissions Required**: `storage`, `scripting`, `activeTab` (host: `https://www.youtube.com/*`).
## Deployment
### Deploy to Cloudflare
1.  **Static UI (Settings Page)**: Push to a Git repository and deploy via Cloudflare Pages for instant global CDN hosting.
2.  **API Backend**: Use Wrangler to deploy Workers:
    ```
    bun install -g wrangler
    wrangler login
    wrangler deploy
    ```
    This deploys the Hono app from `worker/index.ts`, including the `/api/log-copy` endpoint.
Built with ❤️ at Cloudflare.