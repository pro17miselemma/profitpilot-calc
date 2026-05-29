// Privacy-friendly analytics wrapper (Plausible / GA4 ready)

const isAnalyticsEnabled = () => {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('cookie-consent') === 'accepted';
};

export const initAnalytics = () => {
  if (typeof window === 'undefined') return;

  const id = import.meta.env.VITE_ANALYTICS_ID || '';
  if (!id) {
    if (import.meta.env.DEV) {
      console.log('[Analytics] No ID found, running in dev mode');
    }
    return;
  }

  if (!isAnalyticsEnabled()) return;

  console.log(`[Analytics] Initialized with ID: ${id}`);

  /*
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', id);
  */
};

export const trackEvent = (eventName, props = {}) => {
  if (!isAnalyticsEnabled()) return;

  // Never send PII (email, raw dollar amounts, etc.)
  const safeProps = Object.fromEntries(
    Object.entries(props).filter(([key]) => !['email', 'value', 'amount', 'price', 'cost'].includes(key))
  );

  console.log(`[Analytics] ${eventName}`, Object.keys(safeProps).length ? safeProps : '');

  // if (window.gtag) window.gtag('event', eventName, safeProps);
};

/** Call after user accepts cookies so production scripts can load */
export const enableAnalytics = () => {
  initAnalytics();
};
