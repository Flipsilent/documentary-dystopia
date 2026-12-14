import { useT } from '../i18n';

const L = {
  kicker: { ru: 'Новостная игра', en: 'A newsgame' },
  title: { ru: 'Документальная антиутопия', en: 'Documentary Dystopia' },
  lead: {
    ru: 'Вы живёте в обычном российском городе. Всё, что здесь произойдёт, уже случилось с реальными людьми.',
    en: 'You live in an ordinary Russian city. Everything that happens here has already happened to real people.',
  },
  rule: {
    ru: 'Город, приложения и герои выдуманы. Законы, суды и наказания настоящие.',
    en: 'The city, its apps and its people are fiction. The laws, courts and penalties are real.',
  },
  safety: {
    ru: 'Без регистрации. Игра ничего не сохраняет и никуда не отправляет: закроете вкладку, и следов не останется.',
    en: 'No sign-up. The game stores nothing and sends nothing: close the tab and no trace remains.',
  },
  start: { ru: 'Начать', en: 'Start' },
  proto: { ru: 'Прототип для дипломной работы · глава 1 из 7', en: 'Thesis prototype · chapter 1 of 7' },
};

export function Intro({ onStart }: { onStart: () => void }) {
  const t = useT();
  return (
    <section className="intro">
      <div className="intro__fog" aria-hidden="true" />
      <div className="intro__content">
        <span className="kicker">{t(L.kicker)}</span>
        <h1>{t(L.title)}</h1>
        <p className="intro__lead">{t(L.lead)}</p>
        <p>{t(L.rule)}</p>
        <p className="intro__safety">{t(L.safety)}</p>
        <button className="btn-world" onClick={onStart}>
          {t(L.start)}
        </button>
        <p className="intro__proto">{t(L.proto)}</p>
      </div>
    </section>
  );
}
