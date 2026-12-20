// ==========================================================================
// i18n da V1 — PT (base) + EN + ES, no padrão do nestspaces:
// cada elemento traz data-pt / data-en / data-es e um script no cliente
// troca o texto conforme o idioma escolhido. PT é o idioma por omissão.
// ==========================================================================

export type Tri = { pt: string; en: string; es: string };

/** Helper curto para declarar uma string nos três idiomas. */
export const T = (pt: string, en: string, es: string): Tri => ({ pt, en, es });

/** Atributos data-* para texto traduzível (usar com spread no elemento). */
export const tri = (o: Tri) => ({ 'data-pt': o.pt, 'data-en': o.en, 'data-es': o.es });

/** Atributos data-*-placeholder (+ placeholder PT por omissão) para inputs. */
export const trip = (o: Tri) => ({
  'data-pt-placeholder': o.pt,
  'data-en-placeholder': o.en,
  'data-es-placeholder': o.es,
  placeholder: o.pt,
});
