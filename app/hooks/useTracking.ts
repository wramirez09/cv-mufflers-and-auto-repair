import { useEffect } from 'react';

/** Sends taps on `data-track` links to GA4, when it is loaded. */
export function useTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLElement>('[data-track]');
      if (link) window.gtag?.('event', link.dataset.track, { placement: link.dataset.place, language: document.documentElement.lang });
    };
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('click', onClick); };
  }, []);
}
