import type { Lang } from '../i18n';
import { formatRub } from '../i18n';
import type { Sanction, Stat } from '../graph';

const yrs = (months: number, lang: Lang) => {
  if (months % 12 !== 0) return lang === 'ru' ? `${months} мес.` : `${months} months`;
  const y = months / 12;
  if (lang === 'en') return `${y} year${y === 1 ? '' : 's'}`;
  return `${y} ${y === 1 ? 'года' : 'лет'}`;
};

export function formatSanction(s: Sanction, lang: Lang): string {
  const ru = lang === 'ru';
  switch (s.type) {
    case 'fine':
      if (s.min_rub && s.max_rub) return ru ? `штраф от ${formatRub(s.min_rub, lang)} до ${formatRub(s.max_rub, lang)}` : `fine ${formatRub(s.min_rub, lang)}–${formatRub(s.max_rub, lang)}`;
      if (s.max_rub) return ru ? `штраф до ${formatRub(s.max_rub, lang)}` : `fine up to ${formatRub(s.max_rub, lang)}`;
      return ru ? 'штраф' : 'fine';
    case 'arrest':
      return ru ? `арест до ${s.max_days} суток` : `up to ${s.max_days} days in jail`;
    case 'compulsory_works':
      return ru ? `обязательные работы до ${s.max_hours} часов` : `up to ${s.max_hours} hours of community work`;
    case 'corrective_labour':
      return ru ? `исправительные работы до ${yrs(s.max_months ?? 0, lang)}` : `corrective labour up to ${yrs(s.max_months ?? 0, lang)}`;
    case 'forced_labour':
      return ru ? `принудительные работы до ${yrs(s.max_months ?? 0, lang)}` : `forced labour up to ${yrs(s.max_months ?? 0, lang)}`;
    case 'prison':
      return ru ? `лишение свободы до ${yrs(s.max_months ?? 0, lang)}` : `prison up to ${yrs(s.max_months ?? 0, lang)}`;
    default:
      return s.type;
  }
}

const METRIC: Record<string, { ru: string; en: string }> = {
  cases: { ru: 'дел в судах', en: 'court cases' },
  cases_known_ngo: { ru: 'известных дел (по данным правозащитников)', en: 'known cases (per rights groups)' },
  punished: { ru: 'человек наказаны', en: 'people punished' },
  charged: { ru: 'человек обвинены', en: 'people charged' },
  convicted: { ru: 'человек осуждены', en: 'people convicted' },
  criminal_cases_known_ngo: { ru: 'известных уголовных дел', en: 'known criminal cases' },
  defendants_known_ngo: { ru: 'известных обвиняемых', en: 'known defendants' },
  fines_total: { ru: 'сумма штрафов', en: 'total fines' },
};

export function metricLabel(metric: string, lang: Lang): string {
  return METRIC[metric]?.[lang] ?? metric;
}

export function formatStatValue(s: Stat, lang: Lang): string | null {
  if (s.value === null) return null;
  const n = s.unit === 'rub' ? formatRub(s.value, lang) : new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-GB').format(s.value);
  if (s.qualifier === 'at_least') return (lang === 'ru' ? 'не менее ' : 'at least ') + n;
  if (s.qualifier === 'more_than') return (lang === 'ru' ? 'более ' : 'more than ') + n;
  return n;
}
