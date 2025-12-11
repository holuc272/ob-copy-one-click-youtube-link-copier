# OB-COPY Chrome Extension Developer Guide
This guide explains how to load and test the OB-COPY extension locally.
## Loading the Unpacked Extension in Chrome
1.  **Build the Project**: The extension files (`content-script.js`, `background.js`, etc.) are generated from the `src/extension` directory during the build process. Run the build command:
    ```bash
    bun run build
    ```
    This will create a `dist` folder containing the compiled extension files.
2.  **Open Chrome Extensions Page**: Open Google Chrome and navigate to `chrome://extensions`.
3.  **Enable Developer Mode**: In the top-right corner of the extensions page, toggle on "Developer mode".
4.  **Load Unpacked**:
    *   Click the "Load unpacked" button that appears.
    *   In the file dialog, select the `dist` folder from the root of this project.
    *   The OB-COPY extension should now appear in your list of extensions.
5.  **Test on YouTube**: Navigate to `https://www.youtube.com`. Search for a video or browse the homepage. When you hover over a video title, the copy icon should appear.
## Settings and Storage
The extension settings are configured on the main web page (the `HomePage` component). These settings are persisted to `chrome.storage.local` for the extension to use.
*   **`includeTimestamp` (boolean)**: If true, appends `&t=...` to the URL.
*   **`useShortLink` (boolean)**: If true, generates a `youtu.be/...` link.
*   **`analyticsOptIn` (boolean)**: If true, sends anonymized copy events to the backend.
The content script reads these values from `chrome.storage.local` to determine how to format the copied URL.
## Troubleshooting
*   **Icon Not Appearing**:
    *   Ensure the extension is enabled in `chrome://extensions`.
    *   Check the browser's developer console on a YouTube page for any errors from the content script.
    *   YouTube's HTML structure can change. The selectors in `content-script.ts` may need to be updated.
*   **Copying Fails**: The `navigator.clipboard.writeText` API requires a secure context (HTTPS) and must be triggered by a user gesture (like a click). Our implementation ensures this. If it fails, check the console for permission errors.