/// <reference types="chrome" />
interface Settings {
  includeTimestamp?: boolean;
  useShortLink?: boolean;
  analyticsOptIn?: boolean;
}
let settings: Settings = {
  includeTimestamp: false,
  useShortLink: false,
  analyticsOptIn: false,
};
// Fetch settings from storage via background script
chrome.runtime.sendMessage({ type: 'getSettings' }, (response) => {
  if (chrome.runtime.lastError) {
    console.warn('OB-COPY: Could not get settings.', chrome.runtime.lastError.message);
  } else {
    settings = { ...settings, ...response };
  }
});
// Listen for settings changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  for (let [key, { newValue }] of Object.entries(changes)) {
    if (key in settings) {
      (settings as any)[key] = newValue;
    }
  }
});
function getVideoId(element: HTMLElement): string | null {
  const anchor = element.querySelector<HTMLAnchorElement>('a#video-title');
  if (anchor && anchor.href) {
    const url = new URL(anchor.href);
    if (url.pathname === '/watch' && url.searchParams.has('v')) {
      return url.searchParams.get('v');
    }
    const match = url.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]+)/);
    if (match) return match[1];
  }
  return null;
}
function showToast(message: string, button: HTMLElement) {
  const existingToast = document.querySelector('.obcopy-toast');
  if (existingToast) existingToast.remove();
  const toast = document.createElement('div');
  toast.className = 'obcopy-toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}
function addCopyButton(element: HTMLElement) {
  if (element.querySelector('.obcopy-btn-container')) return;
  const videoId = getVideoId(element);
  if (!videoId) return;
  const titleAnchor = element.querySelector<HTMLAnchorElement>('a#video-title');
  const titleContainer = titleAnchor?.parentElement;
  if (!titleContainer) return;
  const container = document.createElement('div');
  container.className = 'obcopy-btn-container';
  const button = document.createElement('button');
  button.className = 'obcopy-btn';
  const copyIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
  const checkIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
  button.innerHTML = copyIcon;
  container.appendChild(button);
  titleContainer.style.position = 'relative';
  titleContainer.appendChild(container);
  button.addEventListener('click', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    let urlToCopy = settings.useShortLink
      ? `https://youtu.be/${videoId}`
      : `https://www.youtube.com/watch?v=${videoId}`;
    let timestampIncluded = false;
    if (settings.includeTimestamp && window.location.pathname.includes('/watch')) {
      const videoElement = document.querySelector<HTMLVideoElement>('video.html5-main-video');
      if (videoElement && videoElement.currentTime > 0) {
        const time = Math.floor(videoElement.currentTime);
        urlToCopy += settings.useShortLink ? `?t=${time}` : `&t=${time}s`;
        timestampIncluded = true;
      }
    }
    try {
      await navigator.clipboard.writeText(urlToCopy);
      button.innerHTML = checkIcon;
      button.classList.add('success');
      showToast('Link copied!', button);
      if (settings.analyticsOptIn) {
        chrome.runtime.sendMessage({
          type: 'logCopy',
          payload: {
            videoId,
            format: settings.useShortLink ? 'short' : 'full',
            timestampIncluded,
            ts: new Date().toISOString(),
          },
        });
      }
    } catch (err) {
      console.error('OB-COPY: Failed to copy link.', err);
      showToast('Copy failed!', button);
    } finally {
      setTimeout(() => {
        button.innerHTML = copyIcon;
        button.classList.remove('success');
      }, 1500);
    }
  });
}
function scanAndInject() {
  const videoElements = document.querySelectorAll('ytd-video-renderer, ytd-rich-item-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer');
  videoElements.forEach(el => addCopyButton(el as HTMLElement));
}
let debounceTimer: number;
const observer = new MutationObserver(() => {
  window.clearTimeout(debounceTimer);
  debounceTimer = window.setTimeout(scanAndInject, 100);
});
observer.observe(document.body, {
  childList: true,
  subtree: true,
});
// Initial scan
scanAndInject();