// ==========================================================================
// i18n da V1 — PT (base) + EN + ES.
// A partir da revisão de lançamento: cada idioma tem o seu URL e o seu HTML
// (gerado no build), em vez da troca no cliente. O conteúdo continua a vir
// do mesmo sítio (content/v1.ts) — não há segundo sistema de traduções.
// ==========================================================================

export type Lang = 'pt' | 'en' | 'es';
export type Tri = { pt: string; en: string; es: string };

export const LANGS: Lang[] = ['pt', 'en', 'es'];
export const HTML_LANG: Record<Lang, string> = { pt: 'pt-PT', en: 'en', es: 'es-ES' };
export const LANG_LABEL: Record<Lang, string> = { pt: 'PT', en: 'EN', es: 'ES' };

/** Helper curto para declarar uma string nos três idiomas. */
export const T = (pt: string, en: string, es: string): Tri => ({ pt, en, es });

/** Escolhe o texto no idioma pedido. */
export const pick = (o: Tri, lang: Lang): string => o[lang];
