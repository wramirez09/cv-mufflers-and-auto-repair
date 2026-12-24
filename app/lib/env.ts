/** Anything but an explicit `live` is a preview. The build rejects other values. */
export const isPreview = import.meta.env.VITE_SITE_MODE !== 'live';

/** GA4 measurement ID. Never used in preview mode. */
export const gaId = isPreview ? '' : (import.meta.env.VITE_GA_ID ?? '');
