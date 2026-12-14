import { useState } from 'react';
import { formatDate, trData, useT, type L10n } from '../i18n';
import {
  articleLabel,
  casesForDossier,
  getAction,
  escalationsOf,
  getArticle,
  getPerson,
  getRegion,
  getSource,
  statsFor,
  type Article,
} from '../graph';
import { formatSanction, formatStatValue, metricLabel } from './format';
import './dossier.css';

type Tab = 'law' | 'numbers' | 'people';

const L = {
  dossier: { ru: 'Досье', en: 'Dossier' },
  chapter: { ru: 'Глава', en: 'Chapter' },
  tabs: {
    law: { ru: 'Закон', en: 'The law' },
    numbers: { ru: 'Цифры', en: 'Numbers' },
    people: { ru: 'Люди', en: 'People' },
  },
  fiction: {
    ru: 'Вымысел закончился. Дальше только факты: настоящие статьи, судебная статистика и люди, которых наказали за то же, что сделал ваш герой.',
    en: 'The fiction ends here. What follows is fact: real articles of law, court statistics and people punished for what your character just did.',
  },
  submitted: {
    ru: 'Вы уступили интерфейсу, поэтому протокола не было. Вот что грозило бы за то, что вы хотели сделать.',
    en: 'You gave in to the interface, so there was no charge sheet. This is what you would have faced for what you wanted to do.',
  },
  sanctions: { ru: 'Санкции для граждан', en: 'Penalties for citizens' },
  part: { ru: 'ч.', en: 'part' },
  escalation: { ru: 'Если повторить', en: 'If it happens again' },
  rights: { ru: 'Права человека', en: 'Human rights' },
  rightsNote: {
    ru: 'Россия вышла из Совета Европы в 2022 году и не признаёт эти оценки.',
    en: 'Russia left the Council of Europe in 2022 and does not recognise these findings.',
  },
  hidden: { ru: 'данные скрыты', en: 'data withheld' },
  basedOn: { ru: 'На этом деле основано действие в игре', en: 'An action in the game is based on this case' },
  source: { ru: 'Источник', en: 'Source' },
  verified: { ru: 'проверено', en: 'checked' },
  help: { ru: 'Если это касается вас', en: 'If this concerns you' },
  disclaimer: {
    ru: 'Это не юридическая консультация. Законы меняются; дата проверки указана у каждого факта.',
    en: 'This is not legal advice. Laws change; each fact shows the date it was checked.',
  },
  next: { ru: 'Дальше', en: 'Continue' },
} satisfies Record<string, unknown>;

export interface DossierProps {
  chapter: number;
  chapterTitle: L10n;
  /** действия игрока в этой главе (game_actions.json) */
  actionIds: string[];
  submitted: boolean;
  onNext: () => void;
}

/** S1-09 и аналоги: фактический слой после главы. Белый лист, источники, дата проверки. */
export function Dossier({ chapter, chapterTitle, actionIds, submitted, onNext }: DossierProps) {
  const t = useT();
  const { lang } = t;
  const [tab, setTab] = useState<Tab>('law');

  const articleIds = [...new Set(actionIds.flatMap(getArticleIdsForAction))];
  const arts = articleIds.map(getArticle).filter((a): a is Article => Boolean(a));
  const cases = casesForDossier(actionIds, articleIds, chapter);
  const basedOn = new Set(actionIds.flatMap((id) => getActionBasedOn(id)));
  const helpLinks = [...new Map(arts.flatMap((a) => a.help_links).map((h) => [h.url, h])).values()];

  return (
    <div className="dossier-wrap">
      <article className="dossier">
        <header className="dossier__head">
          <span className="dossier__title">{t(L.dossier)}</span>
          <span className="dossier__chapter">
            {t(L.chapter)} {chapter} · «{t(chapterTitle)}»
          </span>
        </header>
        <p className="dossier__lead">{submitted ? t(L.submitted) : t(L.fiction)}</p>

        <nav className="dossier__tabs" role="tablist">
          {(Object.keys(L.tabs) as Tab[]).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'is-on' : ''} onClick={() => setTab(k)}>
              {t(L.tabs[k])}
            </button>
          ))}
        </nav>

        {tab === 'law' &&
          arts.map((a) => (
            <section key={a.id} className="dossier__article">
              <h2>{articleLabel(a, lang)}</h2>
              <h3>{trData(a.title, lang)}</h3>
              <p>{trData(a.explain, lang)}</p>
              <h4>{t(L.sanctions)}</h4>
              <ul className="dossier__parts">
                {a.parts
                  .filter((p) => Array.isArray(p.sanctions_citizen) && p.sanctions_citizen.length > 0)
                  .map((p) => (
                    <li key={p.part}>
                      <b>
                        {t(L.part)} {p.part}
                      </b>{' '}
                      {lang === 'ru' ? `(${p.gist}): ` : ': '}
                      {(p.sanctions_citizen as Exclude<typeof p.sanctions_citizen, string>).map((s) => formatSanction(s, lang)).join(lang === 'ru' ? '; или ' : '; or ')}
                    </li>
                  ))}
              </ul>
              {escalationsOf(a.id).map((e) => {
                const to = getArticle(e.to);
                return to ? (
                  <div key={e.to} className="dossier__escalation">
                    <span className="kicker">{t(L.escalation)}</span>
                    <p>
                      {trData(e.attrs?.condition, lang)}: <b>{articleLabel(to, lang)}</b>. {trData(to.explain, lang)}
                    </p>
                  </div>
                ) : null;
              })}
              {a.intl_assessment.length > 0 || a.rights_violated.length > 0 ? (
                <div className="dossier__rights">
                  <span className="kicker">{t(L.rights)}</span>
                  <p>{a.rights_violated.join(', ')}</p>
                  {a.intl_assessment.map((i) => (
                    <p key={i.title}>
                      <SourceLink id={i.source} label={`${i.body}, ${i.title}`} />, {formatDate(i.date, lang)}: {trData(i.finding, lang)}
                    </p>
                  ))}
                  <p className="dossier__muted">{t(L.rightsNote)}</p>
                </div>
              ) : null}
              <p className="dossier__meta">
                {a.edition} · {t(L.verified)} {formatDate(a.verified_at, lang)} · {a.sources.map((s) => <SourceLink key={s} id={s} />)}
              </p>
            </section>
          ))}

        {tab === 'numbers' &&
          arts.map((a) => (
            <section key={a.id} className="dossier__numbers">
              <h2>{articleLabel(a, lang)}</h2>
              <table>
                <tbody>
                  {statsFor(a.id).map((s) => {
                    const v = formatStatValue(s, lang);
                    return (
                      <tr key={s.id}>
                        <th>
                          {s.year}
                          {s.period ? ` ${s.period}` : ''}
                        </th>
                        <td>{v ?? <span className="redacted" title={t(L.hidden)}>{t(L.hidden)}</span>}</td>
                        <td>
                          {metricLabel(s.metric, lang)}
                          {s.note && lang === 'ru' ? <small> ({s.note})</small> : null}
                        </td>
                        <td>
                          <SourceLink id={s.source} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          ))}

        {tab === 'people' && (
          <section className="dossier__people">
            {cases.map((c) => {
              const person = getPerson(c.person);
              const region = c.region ? getRegion(c.region) : undefined;
              return (
                <div key={c.id} className="case-card">
                  <span className="kicker">
                    {person?.display}
                    {person?.profession ? `, ${trData(person.profession, lang)}` : ''}
                    {region ? `, ${trData(region.name, lang)}` : ''}, {c.year}
                  </span>
                  <p>{trData(c.summary, lang)}</p>
                  {c.verdict.penalty ? <p className="case-card__verdict">{trData(c.verdict.penalty, lang)}</p> : null}
                  <p className="dossier__meta">
                    {basedOn.has(c.id) ? <b>{t(L.basedOn)}. </b> : null}
                    {t(L.source)}: {c.sources.map((s) => <SourceLink key={s} id={s} />)} · {t(L.verified)} {formatDate(c.verified_at, lang)}
                  </p>
                </div>
              );
            })}
          </section>
        )}

        <footer className="dossier__foot">
          <span className="kicker">{t(L.help)}</span>
          <p>
            {helpLinks.map((h) => (
              <a key={h.url} href={h.url} target="_blank" rel="noopener noreferrer">
                {h.name}
              </a>
            ))}
          </p>
          <p className="dossier__muted">{t(L.disclaimer)}</p>
        </footer>
      </article>
      <button className="btn-world" onClick={onNext}>
        {t(L.next)}
      </button>
    </div>
  );
}

function getArticleIdsForAction(id: string): string[] {
  return getAction(id)?.triggers ?? [];
}
function getActionBasedOn(id: string): string[] {
  return getAction(id)?.based_on ?? [];
}

function SourceLink({ id, label }: { id: string; label?: string }) {
  const s = getSource(id);
  if (!s) return <span>{label ?? id}</span>;
  return (
    <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.title}>
      {label ?? s.publisher}
    </a>
  );
}
