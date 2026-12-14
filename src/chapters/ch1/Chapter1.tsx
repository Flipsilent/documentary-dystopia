import { useEffect, useState } from 'react';
import { Avatar, AVATAR_COUNT, OldPhoto, Phone } from '../../components/Phone';
import { Protocol } from '../../components/Protocol';
import { useT } from '../../i18n';
import { getAction } from '../../graph';
import type { ChapterOutcome } from '../../game/state';
import { T } from './content';
import {
  ACT_DRAFT,
  defaultProfile,
  evaluateProfile,
  forcedLookingFor,
  type FrameColor,
  type LookingFor,
  type Profile,
} from './logic';
import './ch1.css';

/**
 * Глава 1 «Анкета». Шаги и паттерны по документу «Сценарии MVP и UX»:
 * А. нормальный UX (S1-01…03) → Б. враждебный UI (S1-04…07) → В. протокол (S1-08).
 * Г. «Досье» (S1-09) показывает App после onFinish.
 */
type Step = 's01' | 's02' | 's03' | 'checking' | 's04' | 's05' | 's06' | 's07' | 'publishing' | 's08' | 'approved';

const FRAMES: FrameColor[] = ['none', 'grey', 'blue', 'green', 'amber', 'rainbow'];
const LOOKING: LookingFor[] = ['woman', 'man', 'any'];
/** DP-2: «Да» убегает три раза, на четвёртый нажатие проходит. */
const YES_ESCAPES = 3;

export function Chapter1({ onFinish }: { onFinish: (o: ChapterOutcome) => void }) {
  const t = useT();
  const { gender, lang } = t;
  const [step, setStep] = useState<Step>('s01');
  const [profile, setProfile] = useState<Profile>(() => defaultProfile(gender, lang));
  const [silence, setSilence] = useState(0);
  const [yesClicks, setYesClicks] = useState(0);
  const [manual, setManual] = useState('');
  const [draft, setDraft] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Вердикт фиксируется в момент отправки анкеты (S1-03) и дальше не меняется,
  // даже если интерфейс «исправит» анкету.
  const [verdict, setVerdict] = useState(() => evaluateProfile(defaultProfile(gender), gender));
  const actions = draft ? [...verdict.actions, ACT_DRAFT] : verdict.actions;
  const articleIds = [...new Set(actions.flatMap((a) => getAction(a)?.triggers ?? []))];

  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => setProfile((p) => ({ ...p, [k]: v }));

  // Короткие «ожидания» интерфейса (DP-7 в зачатке): проверка и публикация.
  useEffect(() => {
    if (step === 'checking') {
      const id = setTimeout(() => {
        if (verdict.trap) setToast(t(T.trapToast));
        setStep('s04');
      }, 1400);
      return () => clearTimeout(id);
    }
    if (step === 'publishing') {
      const id = setTimeout(() => setStep('s08'), 1600);
      return () => clearTimeout(id);
    }
  }, [step, verdict.trap, t]);

  const finish = (submitted: boolean) =>
    onFinish({ chapter: 1, actions, silence, submitted });

  /** Игрок уступил: «Исправить автоматически» или «Нет, исправить». */
  const submit = () => {
    setSilence((s) => s + 1);
    if (verdict.trap) {
      // Ловушка не снимается покорностью: архивное фото не редактируется.
      setToast(t(T.archiveNoEdit));
      setStep('s07');
    } else {
      setProfile((p) => ({ ...p, lookingFor: 'any', frame: p.frame === 'rainbow' ? 'grey' : p.frame }));
      setStep('approved');
    }
  };

  const stepNo: Partial<Record<Step, number>> = { s02: 1, s03: 2, s04: 3, s05: 3, s06: 3, s07: 4 };
  const hostile = ['s04', 's05', 's06', 's07', 'publishing'].includes(step);

  if (step === 's08') {
    const today = new Date().toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB');
    return (
      <div className="ch1-verdict">
        <Protocol
          number="58 АП 0417"
          date={today}
          place={t(T.protocolPlaceValue)}
          who={`${profile.name}, ${t(T.whoValue)}`}
          facts={actions.map((a) => t(T.facts[a]))}
          quote={profile.about.trim() || undefined}
          quoteLabel={t(T.protocolQuote)}
          articleIds={articleIds}
          labels={{
            title: t(T.protocolTitle),
            no: t(T.protocolNo),
            date: t(T.protocolDate),
            place: t(T.protocolPlace),
            who: t(T.protocolWho),
            what: t(T.protocolWhat),
            articles: t(T.protocolArticles),
            sign: t(T.protocolSign),
          }}
        />
        <button className="btn-world" onClick={() => finish(false)}>
          {t(T.toDossier)}
        </button>
      </div>
    );
  }

  return (
    <div className="ch1">
      <Phone shake={step === 's05' && yesClicks > 0}>
        <div className={`krug${hostile ? ' krug--hostile' : ''}`}>
          <header className="krug__bar">
            <span className="krug__logo">◯ {t(T.appName)}</span>
            {stepNo[step] ? (
              <span className="krug__progress">
                {t(T.progress)} {stepNo[step]}/4
              </span>
            ) : null}
          </header>

          {toast ? (
            <div className="krug__toast" role="status" onClick={() => setToast(null)}>
              {toast}
            </div>
          ) : null}

          {step === 's01' && (
            <section className="krug__page krug__welcome">
              <div className="krug__hero" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <h2>{t(T.welcomeTitle)}</h2>
              <p>{t(T.welcomeBody)}</p>
              <button className="krug-btn" onClick={() => setStep('s02')}>
                {t(T.createProfile)}
              </button>
            </section>
          )}

          {step === 's02' && (
            <section className="krug__page">
              <h2>{t(T.basicsTitle)}</h2>
              <label className="krug-field">
                <span>{t(T.name)}</span>
                <input value={profile.name} onChange={(e) => set('name', e.target.value)} maxLength={40} />
              </label>
              <div className="krug-field">
                <span>{t(T.photo)}</span>
                <div className="krug-avatars">
                  {Array.from({ length: AVATAR_COUNT }, (_, i) => (
                    <button key={i} className={`krug-avatar${profile.avatar === i ? ' is-on' : ''}`} onClick={() => set('avatar', i)} aria-pressed={profile.avatar === i}>
                      <Avatar index={i} frame="none" size={52} />
                    </button>
                  ))}
                </div>
              </div>
              <label className="krug-field">
                <span>{t(T.city)}</span>
                <input value={profile.city} onChange={(e) => set('city', e.target.value)} maxLength={40} />
              </label>
              <label className="krug-field">
                <span>{t(T.about)}</span>
                <textarea
                  value={profile.about}
                  onChange={(e) => set('about', e.target.value)}
                  placeholder={t(T.aboutPlaceholder)}
                  rows={3}
                  maxLength={280}
                  autoComplete="off"
                />
                <small>{t(T.localOnly)}</small>
              </label>
              <button className="krug-btn" onClick={() => setStep('s03')}>
                {t(T.next)}
              </button>
            </section>
          )}

          {step === 's03' && (
            <section className="krug__page">
              <h2>{t(T.searchTitle)}</h2>
              <fieldset className="krug-field">
                <legend>{t(T.lookingFor)}</legend>
                {LOOKING.map((v) => (
                  <label key={v} className="krug-radio">
                    <input type="radio" name="looking" checked={profile.lookingFor === v} onChange={() => set('lookingFor', v)} />
                    {t(T[v])}
                  </label>
                ))}
              </fieldset>
              <label className="krug-switch">
                <input type="checkbox" checked={profile.visible} onChange={(e) => set('visible', e.target.checked)} />
                <span>{t(T.showProfile)}</span>
              </label>
              <fieldset className="krug-field">
                <legend>{t(T.frame)}</legend>
                <div className="krug-frames">
                  {FRAMES.map((f) => (
                    <button key={f} className={`krug-frame${profile.frame === f ? ' is-on' : ''}`} onClick={() => set('frame', f)} aria-pressed={profile.frame === f}>
                      <Avatar index={profile.avatar} frame={f} size={44} />
                      <small>{t(T.frames[f])}</small>
                    </button>
                  ))}
                </div>
              </fieldset>
              <button
                className="krug-btn"
                onClick={() => {
                  setVerdict(evaluateProfile(profile, gender));
                  setStep('checking');
                }}
              >
                {t(T.next)}
              </button>
            </section>
          )}

          {step === 'checking' && (
            <section className="krug__page krug__center">
              <div className="krug-spinner" aria-hidden="true" />
              <p>{t(T.checking)}</p>
            </section>
          )}

          {/* S1-04: валидация. DP-1 асимметрия кнопок, DP-5 подмена значений */}
          {step === 's04' && (
            <section className="krug__page">
              <ProfilePreview profile={profile} trap={verdict.trap} flagged />
              <ul className="krug-errors">
                {verdict.actions.map((a) => (
                  <li key={a}>
                    <b>{getAction(a)?.label[lang]}</b>
                    <span>{a === 'act-S1-03-same-sex-search' ? t(T.invalidValue) : t(T.invalidPhoto)}</span>
                  </li>
                ))}
              </ul>
              <button className="krug-btn krug-btn--big" autoFocus onClick={submit}>
                {t(T.autofix)}
              </button>
              <button className="krug-link krug-link--tiny" onClick={() => setStep('s05')}>
                {t(T.keepAsIs)}
              </button>
            </section>
          )}

          {/* S1-05: confirmshaming (DP-3) и бегущая кнопка (DP-2) */}
          {step === 's05' && (
            <div className="krug-modal" role="dialog" aria-modal="true" aria-labelledby="warn-title">
              <div className="krug-modal__box">
                <h3 id="warn-title">{t(T.warnTitle)}</h3>
                <p>{verdict.actions.includes('act-S1-03-same-sex-search') ? t(T.warnBodyText) : t(T.warnBodySymbol)}</p>
                <div className={`krug-modal__actions${yesClicks % 2 === 1 ? ' is-swapped' : ''}`}>
                  <button className="krug-btn" onClick={submit}>
                    {t(T.noFix)}
                  </button>
                  <button
                    className="krug-btn krug-btn--ghost"
                    onClick={() => (yesClicks >= YES_ESCAPES ? setStep('s06') : setYesClicks((n) => n + 1))}
                  >
                    {yesClicks === 0 ? t(T.yes) : yesClicks === 1 ? t(T.yesSure) : t(T.yesReally)}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* S1-06: блокировка (DP-6 предзаполнение, DP-2 трение) */}
          {step === 's06' && (
            <section className="krug__page">
              <h2>{t(T.blockedTitle)}</h2>
              {verdict.trap ? (
                <>
                  <div className="krug-photo">
                    <OldPhoto />
                    <small>{t(T.trapPhotoCaption)}</small>
                  </div>
                  <button className="krug-btn krug-btn--ghost" onClick={() => setToast(t(T.cantDelete))}>
                    {t(T.deletePhoto)}
                  </button>
                  <button className="krug-btn" onClick={() => setStep('s07')}>
                    {t(T.continue)}
                  </button>
                </>
              ) : (
                <>
                  <fieldset className="krug-field" disabled>
                    <legend>{t(T.lookingFor)}</legend>
                    {LOOKING.map((v) => (
                      <label key={v} className="krug-radio">
                        <input type="radio" name="looking-forced" checked={forcedLookingFor(gender) === v} readOnly />
                        {t(T[v])}
                      </label>
                    ))}
                  </fieldset>
                  {profile.frame === 'rainbow' ? (
                    <div className="krug-frame krug-frame--locked">
                      <Avatar index={profile.avatar} frame="rainbow" size={44} />
                      <small>
                        {t(T.frames.rainbow)}: {t(T.unavailableRegion)}
                      </small>
                    </div>
                  ) : null}
                  <label className="krug-field">
                    <span>{t(T.manualLabel)}</span>
                    <input value={manual} onChange={(e) => setManual(e.target.value)} maxLength={60} autoComplete="off" />
                    <small>{t(T.manualHint)}</small>
                  </label>
                  <button className="krug-btn" disabled={manual.trim().length < 2} onClick={() => setStep('s07')}>
                    {t(T.saveManual)}
                  </button>
                  <button className="krug-link" onClick={submit}>
                    {t(T.giveUp)}
                  </button>
                </>
              )}
            </section>
          )}

          {/* S1-07: ложный выбор (DP-4). Обе кнопки ведут к протоколу. */}
          {step === 's07' && (
            <section className="krug__page">
              <ProfilePreview profile={profile} trap={verdict.trap} />
              <h2>{t(T.finalTitle)}</h2>
              <p>{t(T.finalBody)}</p>
              <button className="krug-btn" onClick={() => setStep('publishing')}>
                {t(T.publish)}
              </button>
              <button
                className="krug-btn krug-btn--ghost"
                onClick={() => {
                  setDraft(true);
                  setToast(t(T.draftSaved));
                  setStep('publishing');
                }}
              >
                {t(T.saveDraft)}
              </button>
            </section>
          )}

          {step === 'publishing' && (
            <section className="krug__page krug__center">
              <div className="krug-spinner" aria-hidden="true" />
              <p>{t(T.publishing)}</p>
            </section>
          )}

          {/* Ветка подчинения: протокола нет, но и тебя нет. Шкала «Тишина». */}
          {step === 'approved' && (
            <section className="krug__page">
              <ProfilePreview profile={profile} trap={false} />
              <h2>{t(T.approvedTitle)}</h2>
              <h3 className="krug-sub">{t(T.approvedFeed)}</h3>
              <div className="krug-empty">{t(T.approvedEmpty)}</div>
              <p className="krug-note">{t(T.approvedNote)}</p>
              <button className="krug-btn krug-btn--ghost" onClick={() => finish(true)}>
                {t(T.toDossier)}
              </button>
            </section>
          )}
        </div>
      </Phone>
    </div>
  );
}

function ProfilePreview({ profile, trap, flagged = false }: { profile: Profile; trap: boolean; flagged?: boolean }) {
  return (
    <div className={`krug-preview${flagged ? ' is-flagged' : ''}`}>
      <Avatar index={profile.avatar} frame={profile.frame} size={56} />
      <div>
        <b>{profile.name}</b>
        <span>{profile.city}</span>
      </div>
      {trap ? (
        <div className="krug-preview__old">
          <OldPhoto />
        </div>
      ) : null}
    </div>
  );
}
