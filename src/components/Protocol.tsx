import { useT } from '../i18n';
import { articleLabel, getArticle } from '../graph';
import './protocol.css';

export interface ProtocolProps {
  number: string;
  date: string;
  place: string;
  who: string;
  facts: string[];
  quote?: string;
  quoteLabel?: string;
  articleIds: string[];
  labels: { title: string; no: string; date: string; place: string; who: string; what: string; articles: string; sign: string };
}

/** Бланк протокола: интерфейс соцсети «гаснет» и сменяется документом. */
export function Protocol(p: ProtocolProps) {
  const t = useT();
  return (
    <article className="protocol" aria-label={p.labels.title}>
      <header className="protocol__head">
        <div className="protocol__title">{p.labels.title}</div>
        <div className="protocol__no">
          {p.labels.no} {p.number}
        </div>
      </header>
      <dl className="protocol__fields">
        <dt>{p.labels.date}</dt>
        <dd>{p.date}</dd>
        <dt>{p.labels.place}</dt>
        <dd>{p.place}</dd>
        <dt>{p.labels.who}</dt>
        <dd>{p.who}</dd>
        <dt>{p.labels.what}</dt>
        <dd>
          {p.facts.join('; ')}.
          {p.quote ? (
            <span className="protocol__quote">
              {' '}
              {p.quoteLabel}: «{p.quote}».
            </span>
          ) : null}
        </dd>
        <dt>{p.labels.articles}</dt>
        <dd>
          {p.articleIds.map((id) => {
            const a = getArticle(id);
            return a ? (
              <div key={id} className="protocol__article">
                {articleLabel(a, t.lang)}: {t.lang === 'ru' ? a.title.ru : a.title.en}
              </div>
            ) : null;
          })}
        </dd>
      </dl>
      <footer className="protocol__sign">
        <span>{p.labels.sign}</span>
        <span className="protocol__line" />
      </footer>
    </article>
  );
}
