import { useT, type Gender } from '../i18n';

/** Пролог: выбор героя. Дальше история начинается сценой у подъезда (глава 1). */
const L = {
  kicker: { ru: 'Пролог', en: 'Prologue' },
  title: { ru: 'Обычный вторник', en: 'An ordinary Tuesday' },
  who: { ru: 'Кто вы?', en: 'Who are you?' },
  vera: { ru: 'Вера', en: 'Vera' },
  viktor: { ru: 'Виктор', en: 'Viktor' },
  bio: {
    ru: '27 лет, учитель истории. Месяц назад переезд в Северокамск: школа №17, съёмная квартира в панельке, у подъезда третий год раскопана теплотрасса.',
    en: '27, history teacher. Moved to Severokamsk a month ago: School No. 17, a rented flat in a panel block, a heating-pipe trench outside the entrance that has been open for three years.',
  },
  bioF: { ru: 'Учительница истории.', en: 'History teacher.' },
  bioM: { ru: 'Учитель истории.', en: 'History teacher.' },
};

export function Prologue({ onChoose }: { onChoose: (g: Gender) => void }) {
  const t = useT();
  return (
    <section className="prologue">
      <span className="kicker">
        {t(L.kicker)} · {t(L.title)}
      </span>
      <h1>{t(L.who)}</h1>
      <div className="prologue__choice">
        {(['f', 'm'] as Gender[]).map((g) => (
          <button key={g} className="hero-card" onClick={() => onChoose(g)}>
            <span className="hero-card__name">{g === 'f' ? t(L.vera) : t(L.viktor)}</span>
            <span className="hero-card__role">{g === 'f' ? t(L.bioF) : t(L.bioM)}</span>
          </button>
        ))}
      </div>
      <p className="prologue__bio">{t(L.bio)}</p>
    </section>
  );
}
