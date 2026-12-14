import type { L10n } from '../i18n';

/**
 * Сборы организаций, которые помогают политзаключённым (решение 9.12.2026).
 * Деньги идут напрямую организациям; автор их не получает. Суммы не обещаем.
 * TODO перед запуском: проверить статус каждой организации в РФ
 * (если «нежелательная», убрать ссылку из русской сборки) и точные адреса страниц пожертвований.
 */
export interface SupportLink {
  name: L10n;
  what: L10n;
  url: string;
}

export const SUPPORT_LINKS: SupportLink[] = [
  {
    name: { ru: 'ОВД-Инфо', en: 'OVD-Info' },
    what: { ru: 'Юридическая помощь задержанным и преследуемым, база дел.', en: 'Legal aid for people detained and prosecuted; case database.' },
    url: 'https://ovd.info/',
  },
  {
    name: { ru: 'Поддержка политзаключённых. Мемориал', en: 'Support for Political Prisoners. Memorial' },
    what: { ru: 'Списки политзаключённых, адвокаты, помощь семьям.', en: 'Lists of political prisoners, lawyers, help for families.' },
    url: 'https://memopzk.org/',
  },
  // «Передача»: добавить после проверки адреса и статуса.
];

export const SUPPORT_NOTE: L10n = {
  ru: 'Деньги уходят напрямую организациям. Автор игры их не получает.',
  en: 'Money goes directly to these organisations. The game’s author receives nothing.',
};
