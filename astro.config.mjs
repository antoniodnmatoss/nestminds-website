// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domínio servido: www.nestminds.pt (o apex redireciona 308 -> www no Vercel).
// Alinhar canonical/og/sitemap/hreflang ao domínio servido (item 37 da revisão).
// i18n por URL: PT em /, EN em /en/, ES em /es/ (HTML por idioma gerado no build).
export default defineConfig({
  site: 'https://www.nestminds.pt',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
