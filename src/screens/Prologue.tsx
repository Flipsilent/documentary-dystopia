import { useState } from 'react';
import { Phone } from '../components/Phone';
import { useT, type Gender } from '../i18n';

/**
 * Пролог «Обычный вторник» (краткая версия для среза):
 * выбор героя и экран блокировки с «хорошим» интерфейсом.
 */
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
  day: { ru: 'вторник, 18 ноября', en: 'Tuesday, 18 November' },
  n1app: { ru: 'Госокно', en: 'Gosokno' },
  n1: { ru: 'Ваша запись к терапевту подтверждена. Мы заботимся о вас.', en: 'Your appointment with the GP is confirmed. We care about you.' },
  n2app: { ru: 'Дневник', en: 'Dnevnik' },
  n2: { ru: 'Напоминание: в понедельник «Разговоры о важном», 1-й урок.', en: 'Reminder: Monday, "Conversations about Important Things", 1st period.' },
  n3app: { ru: 'Круг', en: 'Krug' },
  n3: { ru: 'Вы в Северокамске уже месяц. Пора найти своих!', en: 'You have been in Severokamsk for a month. Time to find your people!' },
  open: { ru: 'Открыть', en: 'Open' },
  hint: { ru: 'Нажмите на уведомление', en: 'Tap the notification' },
};

export function Prologue({ onChoose }: { onChoose: (g: Gender) => void }) {
  const t = useT();
  const [gender, setGender] = useState<Gender | null>(null);

  if (!gender) {
    return (
      <section className="prologue">
        <span className="kicker">
          {t(L.kicker)} · {t(L.title)}
        </span>
        <h1>{t(L.who)}</h1>
        <div className="prologue__choice">
          {(['f', 'm'] as Gender[]).map((g) => (
            <button key={g} className="hero-card" onClick={() => setGender(g)}>
              <span className="hero-card__name">{g === 'f' ? t(L.vera) : t(L.viktor)}</span>
              <span className="hero-card__role">{g === 'f' ? t(L.bioF) : t(L.bioM)}</span>
            </button>
          ))}
        </div>
        <p className="prologue__bio">{t(L.bio)}</p>
      </section>
    );
  }

  return (
    <section className="prologue">
      <Phone tone="dark" time="16:04">
        <div className="lock">
          <div className="lock__time">16:04</div>
          <div className="lock__day">{t(L.day)}</div>
          <div className="lock__notes">
            <div className="note">
              <b>{t(L.n1app)}</b>
              <span>{t(L.n1)}</span>
            </div>
            <div className="note">
              <b>{t(L.n2app)}</b>
              <span>{t(L.n2)}</span>
            </div>
            <button className="note note--tap" onClick={() => onChoose(gender)}>
              <b>{t(L.n3app)}</b>
              <span>{t(L.n3)}</span>
            </button>
          </div>
          <div className="lock__hint">{t(L.hint)}</div>
        </div>
      </Phone>
    </section>
  );
}
