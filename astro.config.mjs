// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domínio ativo desde 18 dez 2026 (nestminds.pt live via Vercel).
// V1: rotas limpas — / (homepage PT), /corporate (PT), /international (EN).
// A internacionalização por URL (EN/ES completos) será adicionada quando
// houver versões de conteúdo — sem páginas vazias (brief §7).
export default defineConfig({
  site: 'https://nestminds.pt',
  integrations: [sitemap()],
});
