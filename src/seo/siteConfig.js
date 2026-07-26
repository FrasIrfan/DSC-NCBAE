/** Live site URL — set VITE_SITE_URL in .env when you deploy. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://dscncbae.com').replace(/\/$/, '');

export const SITE_NAME = 'DSC NCBAE';

export const DEFAULT_DESCRIPTION =
  'Official website of DSC NCBAE — a student tech community for learning, building, and growing together.';

/** Wide photo used for WhatsApp / LinkedIn / Facebook / X link previews */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/hero/hero.webp`;
export const DEFAULT_OG_IMAGE_ALT = 'DSC NCBAE community';
