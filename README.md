# OB-COPY — One-Click YouTube Link Copier

[![Deploy to Cloudflare Workers]([cloudflarebutton])]([cloudflarebutton])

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

- **Frontend**: React 18, React Router 6, shadcn/ui (Radix UI primitives), Tailwind CSS 3, Framer Motion (animations), Lucide React (icons), Sonner (toasts).
- **State Management**: Zustand (for extension storage and settings).
- **Build Tools**: Vite (fast bundling), TypeScript (type safety).
- **Backend**: Cloudflare Workers (Hono for API routes, CORS-enabled endpoints for analytics).
- **Extension-Specific**: WebExtension Polyfill (cross-browser API consistency), Chrome Storage API (local settings persistence).
- **Utilities**: React Hook Form (forms), React Query (optional data fetching), Zod (validation), Immer (immutable updates).
- **Deployment**: Cloudflare Pages (static UI), Cloudflare Workers (API), Chrome Web Store (extension packaging).

## Quick Start

1. **Clone the Repository**:
   ```
   git clone <repository-url>
   cd ob-copy
   ```

2. **Install Dependencies** (using Bun):
   ```
   bun install
   ```

3. **Run Development Server**:
   ```
   bun run dev
   ```
   The app will be available at `http://localhost:3000`. The settings page serves as the primary interface for testing and configuration.

4. **Build for Production**:
   ```
   bun run build
   ```

## Installation for Chrome Extension

### Load Unpacked Extension (Development)

1. Open Chrome and navigate to `chrome://extensions/`.
2. Enable "Developer mode" in the top-right.
3. Click "Load unpacked" and select the `dist/extension` folder (built via `bun run build:extension`—add this script if needed).
4. Navigate to YouTube (`https://www.youtube.com`) and test: Search for videos, hover over titles, and click the copy icon.
5. Settings changes sync via `chrome.storage.local`—reload the extension after updates.

### Packaging for Chrome Web Store

1. Build the extension assets:
   ```
   bun run build
   ```
2. Zip the contents of `dist/extension` (include `manifest.json`, icons, content scripts, etc.).
3. Upload the ZIP to the Chrome Web Store Developer Dashboard for review and publishing.

**Permissions Required**: `activeTab`, `scripting`, `storage`, `clipboardWrite` (host: `https://www.youtube.com/*`).

## Usage

### On YouTube
- Search for videos or browse channels/playlists.
- Hover over any video title in search results, related videos, or grids.
- A small copy icon (📋) appears adjacent to the title.
- Click the icon to copy the URL (with optional timestamp or short format based on settings).
- A brief toast confirms: "Link copied!" The icon shows a checkmark animation.

### Settings Page
- Visit the deployed web app (e.g., via Cloudflare Pages).
- Toggle options:
  - **Include Timestamp**: Appends `?t=XXs` to the URL.
  - **Short Link**: Uses `youtu.be` format instead of full YouTube URL.
  - **Analytics Opt-In**: Enables anonymous event logging to `/api/log-copy`.
- Use the "Test Copy" sandbox to simulate YouTube rows and verify clipboard behavior.
- View install guides, troubleshooting tips, and changelog.

### Analytics (Opt-In)
- When enabled, each copy action sends a minimal POST to the Cloudflare Worker: `{ videoId, timestamp, format }`.
- Data is anonymized and aggregated; view mock stats on the settings page (real integration in Phase 2).

## Development Instructions

### Project Structure
- `src/`: React app source (pages, components, hooks).
- `src/pages/HomePage.tsx`: Main settings dashboard (rewrite as needed).
- `worker/`: Cloudflare Workers backend (`userRoutes.ts` for custom API like `/api/log-copy`).
- `extension/`: Chrome extension files (`manifest.json`, `content-script.ts`, `background.ts`—add in Phase 1).
- `public/`: Static assets (icons: 16x16, 48x48, 128x128 PNGs for extension).

### Running in Development
- Frontend: `bun run dev` (hot-reload at `localhost:3000`).
- Backend: `bun run dev:worker` (if using Wrangler: `wrangler dev` for local Worker simulation).
- Extension: Build extension assets separately, then load unpacked in Chrome. Use `chrome.storage` for settings sync during dev.

### Adding Features
- **Extension Scripts**: Implement content script with MutationObserver for YouTube DOM scanning.
- **API Routes**: Extend `worker/userRoutes.ts` for endpoints (e.g., POST `/api/log-copy`).
- **Testing**: Use Chrome's extension debugger. For UI, add Vitest/Jest for unit tests.
- **Linting & Formatting**: Run `bun run lint` to check code quality.

### Common Pitfalls
- Ensure clipboard writes are triggered by user gestures (direct click handlers).
- Use namespaced CSS classes (e.g., `obcopy-icon`) to avoid conflicts with YouTube's styles.
- Test on YouTube's SPA navigation—re-scan DOM after URL changes.

## Deployment

### Deploy to Cloudflare
1. **Static UI (Settings Page)**: Push to a Git repository and deploy via Cloudflare Pages for instant global CDN hosting.
2. **API Backend**: Use Wrangler to deploy Workers:
   ```
   bun install -g wrangler
   wrangler login
   wrangler deploy
   ```
   This deploys the Hono app from `worker/index.ts`, including CORS for extension fetches.

[![Deploy to Cloudflare Workers]([cloudflarebutton])]([cloudflarebutton])

### Extension Publishing
- After testing unpacked, zip and submit to Chrome Web Store.
- For updates, increment version in `manifest.json` and re-upload.

### Environment Variables
- No secrets required for MVP. For analytics storage (Phase 2), use Cloudflare KV/D1 via `wrangler.toml`.

## Contributing

Contributions are welcome! Please:
- Fork the repo and create a feature branch.
- Add tests for new features.
- Ensure code passes linting (`bun run lint`).
- Submit a PR with a clear description.

Follow the blueprint phases for iterative improvements: Phase 1 focuses on MVP extension + settings; Phase 2 adds polish and advanced features.

## License

MIT License. See [LICENSE](LICENSE) for details.

## Support

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- Report issues via GitHub Issues.

Built with ❤️ for seamless YouTube workflows.