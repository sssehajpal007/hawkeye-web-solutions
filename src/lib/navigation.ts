export const ROUTES = {
  home: '/',
  services: '/services',
  ourWork: '/our-work',
  faqs: '/faqs',
  contact: '/contact',
  terms: '/terms-and-conditions',
  privacy: '/privacy-policy',
} as const;

export const SITE_ORIGIN = 'https://www.hawkeyewebsolutions.com';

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
  const currentPath = normalizePathname(window.location.pathname);

  window.history.pushState(null, '', nextFull);
  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT));

  if (url.hash) {
    const id = url.hash.slice(1);
    const scrollDelay = currentPath !== nextPath ? 2 : 1;
    const scrollStep = (remaining: number) => {
      if (remaining <= 0) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      requestAnimationFrame(() => scrollStep(remaining - 1));
    };
    scrollStep(scrollDelay);
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
}

export function onSpaNavigate(
  event: {
    defaultPrevented: boolean;
    metaKey: boolean;
    ctrlKey: boolean;
    shiftKey: boolean;
    altKey: boolean;
    button?: number;
    preventDefault: () => void;
  },
  targetUrl: string,
  afterNavigate?: () => void
): void {
  if (
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    (typeof event.button === 'number' && event.button !== 0)
  ) {
    return;
  }
  event.preventDefault();
  navigateTo(targetUrl);
  afterNavigate?.();
}
