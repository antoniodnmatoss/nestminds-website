// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domínio ativo desde 18 dez 2026 (nestminds.pt live via Vercel).
export default defineConfig({
  site: 'https://nestminds.pt',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: {
      // /pt/ é explícito (não há raiz sem prefixo) — pedido do brief: URLs por idioma.
      prefixDefaultLocale: true,
    },
  },
  // Modo placeholder: a raiz é a página única "em construção" (src/pages/index.astro).
  // As homepages por idioma reencaminham para a raiz (redirect feito em cada page).
  integrations: [sitemap()],
});
