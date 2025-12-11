/// <reference types="chrome" />
console.log('OB-COPY Background Script Loaded');
// Listen for messages from the content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // Ensure we have a request type
  if (!request.type) {
    return false;
  }
  switch (request.type) {
    case 'getSettings':
      chrome.storage.local.get(['includeTimestamp', 'useShortLink', 'analyticsOptIn'], (result) => {
        sendResponse(result);
      });
      // Return true to indicate we will send a response asynchronously
      return true;
    case 'updateSettings':
      chrome.storage.local.set(request.payload, () => {
        sendResponse({ success: true });
      });
      return true;
    case 'logCopy': {
      // Use a placeholder for the worker URL. In a real deployment, this would be the actual URL.
      const workerUrl = 'https://ob-copy-dbotofameuzdk3p9ph6tb.pages.dev'; // This should be your deployed worker URL
      fetch(`${workerUrl}/api/log-copy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request.payload)
      }).catch(error => {
        // Fail silently as this is an optional analytics feature
        console.warn('OB-COPY: Failed to log analytics event.', error);
      });
      // No response needed for this message type
      break;
    }
  }
  return false;
});
// Open the settings page when the action icon is clicked
chrome.action.onClicked.addListener((tab) => {
    // This should be the URL of your deployed settings page.
    const settingsUrl = 'https://ob-copy-dbotofameuzdk3p9ph6tb.pages.dev'; // This should be your deployed settings page URL
    chrome.tabs.create({ url: settingsUrl });
});