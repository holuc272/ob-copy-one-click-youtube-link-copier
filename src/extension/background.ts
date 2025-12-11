// This is a placeholder file for the background service worker.
// The build process would compile this TypeScript file to JavaScript.
console.log('OB-COPY Background Script Loaded');
// A real implementation would listen for messages from the content script
// to handle tasks like fetching settings from chrome.storage or proxying
// API requests.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'log-copy') {
    // In a real extension, you would fetch your analytics endpoint here
    console.log('Analytics event received:', request.payload);
    // Example:
    // fetch('https://your-worker-url/api/log-copy', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(request.payload)
    // });
    sendResponse({ success: true });
  }
  return true; // Indicates you wish to send a response asynchronously
});
// Example of opening the settings page when the action icon is clicked
chrome.action.onClicked.addListener((tab) => {
    // This should be the URL of your deployed settings page.
    // For local dev, it might be http://localhost:3000
    const settingsUrl = 'http://localhost:3000'; 
    chrome.tabs.create({ url: settingsUrl });
});