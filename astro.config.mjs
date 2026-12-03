import { defineConfig } from 'astro/config';
import { facts, placeholders, fill } from './src/data/facts.mjs';

/**
 * Runs on every Markdown file in src/content/<collection>/<language>/.
 * Fills {{placeholders}} and points internal links at the page's own language.
 */
function localiseContent() {
  return (tree, file) => {
    const where = file.path || file.history?.[0] || '';
    const locale = /[\\/]content[\\/][^\\/]+[\\/]([a-z-]+)[\\/]/.exec(where)?.[1] ?? 'en';
    const vars = placeholders(locale);
    const visit = (node) => {
      if (typeof node.value === 'string') node.value = fill(node.value, vars);
      if (typeof node.url === 'string') {
        node.url = fill(decodeURIComponent(node.url), vars);
        if (locale !== 'en' && node.url.startsWith('/') && !/\.[a-z0-9]+$/i.test(node.url.split('#')[0])) node.url = `/${locale}${node.url}`;
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

export default defineConfig({
  site: facts.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
  markdown: { remarkPlugins: [localiseContent] },
});
