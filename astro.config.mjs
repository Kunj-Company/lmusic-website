import { defineConfig } from 'astro/config';

// The one place the public address is set. Change it here when the site moves.
export const SITE_URL = 'https://lmusic.kunj.company';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
