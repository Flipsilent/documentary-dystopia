import { useEffect, useReducer } from 'react';
import { Chapter1 } from './chapters/ch1/Chapter1';
import { Dossier } from './dossier/Dossier';
import { initialState, reducer } from './game/state';
import { LocaleContext, type Lang } from './i18n';
import { ChapterEnd } from './screens/ChapterEnd';
import { Intro } from './screens/Intro';
import { Prologue } from './screens/Prologue';

const CH1_TITLE = { ru: 'Анкета', en: 'The Profile' };

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'ru' || fromUrl === 'en') return fromUrl;
  return navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

export function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => initialState(initialLang()));
  const ch1 = state.outcomes.find((o) => o.chapter === 1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.phase]);

  return (
    <LocaleContext.Provider value={{ lang: state.lang, gender: state.gender }}>
      <div className={`app app--${state.phase}`} lang={state.lang}>
        <div className="lang-switch" role="group" aria-label="Language">
          {(['ru', 'en'] as Lang[]).map((l) => (
            <button key={l} aria-pressed={state.lang === l} onClick={() => dispatch({ type: 'setLang', lang: l })}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        {state.phase === 'intro' && <Intro onStart={() => dispatch({ type: 'go', phase: 'prologue' })} />}
        {state.phase === 'prologue' && <Prologue onChoose={(gender) => dispatch({ type: 'chooseGender', gender })} />}
        {state.phase === 'chapter1' && <Chapter1 onFinish={(outcome) => dispatch({ type: 'finishChapter', outcome })} />}
        {state.phase === 'dossier1' && ch1 && (
          <Dossier
            chapter={1}
            chapterTitle={CH1_TITLE}
            actionIds={ch1.actions}
            submitted={ch1.submitted}
            onNext={() => dispatch({ type: 'go', phase: 'end' })}
          />
        )}
        {state.phase === 'end' && <ChapterEnd state={state} onRestart={() => dispatch({ type: 'restart' })} />}
      </div>
    </LocaleContext.Provider>
  );
}
