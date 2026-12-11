export const ROUTES = {
  home: '/',
  terms: '/terms-and-conditions',
  privacy: '/privacy-policy',
} as const;

export const NAVIGATE_EVENT = 'hawkeye:navigate';

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function navigateTo(targetUrl: string): void {
  if (typeof window === 'undefined') return;

  const url = new URL(targetUrl, window.location.origin);
  const nextPath = normalizePathname(url.pathname);
  const nextFull = `${nextPath}${url.search}${url.hash}`;

  window.history.pushState(null, '', nextFull);
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT));

  if (url.hash) {
    const id = url.hash.slice(1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}
