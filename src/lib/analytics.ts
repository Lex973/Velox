const viewedSections = new Set<string>();
const reportedScrollDepth = new Set<number>();

const gaId = import.meta.env.VITE_GA_ID;
const ymId = import.meta.env.VITE_YM_ID;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (...args: unknown[]) => void;
  }
}

export const initAnalytics = () => {
  if (gaId && !window.gtag) {
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(gaScript);

    const gaInlineScript = document.createElement('script');
    gaInlineScript.text = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', '${gaId}');
    `;
    document.head.appendChild(gaInlineScript);
  }

  if (ymId && !window.ym) {
    const counterId = Number(ymId);
    const ymScript = document.createElement('script');
    ymScript.text = `
      (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a);
      })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
      ym(${counterId}, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
    `;
    document.head.appendChild(ymScript);
  }
};

export const trackEvent = (eventName: string, params?: Record<string, string | number>) => {
  if (window.gtag) {
    window.gtag('event', eventName, params ?? {});
  }

  if (window.ym && ymId) {
    window.ym(Number(ymId), 'reachGoal', eventName, params ?? {});
  }
};

export const trackCtaClick = (label: string) => {
  trackEvent('cta_click', { label });
};

export const trackFormSubmit = () => {
  trackEvent('form_submit');
};

export const trackSectionView = (sectionId: string) => {
  if (viewedSections.has(sectionId)) {
    return;
  }

  viewedSections.add(sectionId);
  trackEvent('section_view', { section: sectionId });
};

export const trackScrollDepth = (depth: number) => {
  const thresholds = [25, 50, 75, 100];
  const matchedThreshold = [...thresholds].reverse().find((threshold) => depth >= threshold);

  if (!matchedThreshold || reportedScrollDepth.has(matchedThreshold)) {
    return;
  }

  reportedScrollDepth.add(matchedThreshold);
  trackEvent('scroll_depth', { depth: matchedThreshold });
};
