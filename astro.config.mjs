// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domínio servido: www.nestminds.pt (o apex redireciona 308 -> www no Vercel).
// Alinhar canonical/og/sitemap/hreflang ao domínio servido (item 37 da revisão).
// i18n por URL: PT em /, EN em /en/, ES em /es/ (HTML por idioma gerado no build).
export default defineConfig({
  site: 'https://www.nestminds.pt',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Alinhar o sitemap aos canónicos: subpáginas sem barra final; as raízes
      // de locale (/, /en/, /es/) mantêm a barra. Sem isto, o sitemap emite
      // /corporate/ enquanto o canónico é /corporate — a divergência que o
      // Search Console assinalou ("página alternativa com canónico correto").
      serialize(item) {
        const url = new URL(item.url);
        const isLocaleRoot = /^\/(en\/|es\/)?$/.test(url.pathname);
        if (!isLocaleRoot && url.pathname.endsWith('/')) {
          url.pathname = url.pathname.replace(/\/+$/, '');
          item.url = url.toString();
        }
        return item;
      },
    }),
  ],
});
