import { createContext, useContext } from 'react';

export type Lang = 'ru' | 'en';
export type Gender = 'f' | 'm';

/** Текст на двух языках. pl добавим позже, если хватит времени. */
export type L10n = { ru: string; en: string };
/** Текст, который зависит от пола героя (Вера / Виктор). */
export type Gendered = { f: L10n; m: L10n };
export type Text = L10n | Gendered;

export function isGendered(t: Text): t is Gendered {
  return 'f' in t && 'm' in t;
}

export function tr(t: Text, lang: Lang, gender: Gender): string {
  return isGendered(t) ? t[gender][lang] : t[lang];
}

/** Поля из графа знаний: {ru, en, pl|null}, иногда null целиком. */
export function trData(t: { ru: string; en: string } | null | undefined, lang: Lang): string {
  if (!t) return '';
  return t[lang] || t.ru;
}

export interface LocaleCtx {
  lang: Lang;
  gender: Gender;
}

export const LocaleContext = createContext<LocaleCtx>({ lang: 'ru', gender: 'f' });

/** Хук: t(text) возвращает строку на текущем языке и в нужном роде. */
export function useT() {
  const { lang, gender } = useContext(LocaleContext);
  return Object.assign((text: Text) => tr(text, lang, gender), { lang, gender });
}

export function formatRub(n: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-GB').format(n) + (lang === 'ru' ? ' ₽' : ' RUB');
}

export function formatDate(iso: string, lang: Lang): string {
  const parts = iso.split('-').map(Number);
  if (parts.length < 3) return iso;
  const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return d.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' });
}
