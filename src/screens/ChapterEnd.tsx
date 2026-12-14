import { SUPPORT_LINKS, SUPPORT_NOTE } from '../content/support';
import { useT } from '../i18n';
import type { GameState } from '../game/state';

const L = {
  kicker: { ru: 'Конец главы 1', en: 'End of chapter 1' },
  title: { ru: 'Дело заведено', en: 'A file has been opened' },
  titleSilent: { ru: 'Тишина', en: 'Silence' },
  delo: { ru: 'Записей в деле', en: 'Entries in your file' },
  silence: { ru: 'Раз, когда вы промолчали', en: 'Times you stayed silent' },
  deloNote: {
    ru: 'В следующих главах повтор по той же статье в течение года переведёт дело из КоАП в Уголовный кодекс.',
    en: 'In the next chapters, a repeat under the same article within a year moves the case from the administrative code to the Criminal Code.',
  },
  next: { ru: 'Глава 2 «Лента» в разработке.', en: 'Chapter 2, "The Feed", is in development.' },
  help: { ru: 'Реальным людям из досье можно помочь', en: 'You can help the real people from the dossier' },
  again: { ru: 'Пройти главу заново', en: 'Play the chapter again' },
};

export function ChapterEnd({ state, onRestart }: { state: GameState; onRestart: () => void }) {
  const t = useT();
  const silent = state.delo.length === 0;
  return (
    <section className="chapter-end">
      <span className="kicker">{t(L.kicker)}</span>
      <h1>{silent ? t(L.titleSilent) : t(L.title)}</h1>
      <div className="scales">
        <div className="scale">
          <span className="scale__value">{state.delo.length}</span>
          <span className="scale__label">{t(L.delo)}</span>
        </div>
        <div className="scale">
          <span className="scale__value">{state.silence}</span>
          <span className="scale__label">{t(L.silence)}</span>
        </div>
      </div>
      <p>{t(L.deloNote)}</p>
      <p className="chapter-end__next">{t(L.next)}</p>

      <div className="support">
        <span className="kicker">{t(L.help)}</span>
        <ul>
          {SUPPORT_LINKS.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {t(s.name)}
              </a>
              <span>{t(s.what)}</span>
            </li>
          ))}
        </ul>
        <p className="support__note">{t(SUPPORT_NOTE)}</p>
      </div>

      <button className="btn-world" onClick={onRestart}>
        {t(L.again)}
      </button>
    </section>
  );
}
