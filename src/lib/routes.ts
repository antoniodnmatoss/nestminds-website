// ==========================================================================
// Rotas por idioma. PT (base) nos caminhos atuais; EN e ES com prefixo.
//   area ''            -> / , /en/ , /es/
//   area 'international'-> /international , /en/international , /es/international
// Os links antigos /international?lang=en|es são preservados via rewrites
// no vercel.json para o caminho equivalente.
// ==========================================================================
import { LANGS, type Lang } from './i18n';

export type Area = '' | 'international' | 'corporate' | 'privacidade';

export function localePath(area: Area, lang: Lang): string {
  if (lang === 'pt') return area ? `/${area}` : '/';
  return area ? `/${lang}/${area}` : `/${lang}/`;
}

/** Lista de alternativas de idioma para hreflang/seletor. */
export function alternates(area: Area): { lang: Lang; path: string }[] {
  return LANGS.map((lang) => ({ lang, path: localePath(area, lang) }));
}

/** Reescreve um href de navegação para o idioma atual.
 *  '#ancora' fica igual; '/', '/corporate', '/international' ganham o locale. */
export function navHref(href: string, lang: Lang): string {
  if (href.startsWith('#')) return href;
  const area = href.replace(/^\//, '') as Area;
  return localePath(area, lang);
}
