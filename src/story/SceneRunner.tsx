import { useEffect, useState, type ReactNode } from 'react';
import { useT, type L10n } from '../i18n';
import { Background, Sprite } from './art';
import type { CharId, Script } from './types';
import './story.css';

export const NAMES: Record<CharId, { f: L10n; m: L10n }> = {
  hero: { f: { ru: 'Вера', en: 'Vera' }, m: { ru: 'Виктор', en: 'Viktor' } },
  lesha: { f: { ru: 'Лёша', en: 'Lyosha' }, m: { ru: 'Лёша', en: 'Lyosha' } },
  mom: { f: { ru: 'Мама', en: 'Mum' }, m: { ru: 'Мама', en: 'Mum' } },
  neighbour: { f: { ru: 'Зинаида Петровна', en: 'Zinaida Petrovna' }, m: { ru: 'Зинаида Петровна', en: 'Zinaida Petrovna' } },
  crush: { f: { ru: 'Аня', en: 'Anya' }, m: { ru: 'Артём', en: 'Artyom' } },
  gosokno: { f: { ru: 'Госокно', en: 'Gosokno' }, m: { ru: 'Госокно', en: 'Gosokno' } },
  krug: { f: { ru: 'Круг', en: 'Krug' }, m: { ru: 'Круг', en: 'Krug' } },
};

const HINT: L10n = { ru: 'нажмите, чтобы продолжить', en: 'click to continue' };

interface Props {
  script: Script;
  start: string;
  /** выход из сцен: 'exit:phone', 'exit:protocol' и т. п.; silence накоплена в этом прогоне */
  onExit: (exit: string, silence: number) => void;
  /** что-то поверх сцены (телефон) */
  overlay?: ReactNode;
  /** приглушить сцену под наложением */
  dim?: boolean;
}

/** Визуальная новелла: фон, персонажи, рассказчик, реплики и выборы. */
export function SceneRunner({ script, start, onExit, overlay, dim = false }: Props) {
  const t = useT();
  const [nodeId, setNodeId] = useState(start);
  const [beat, setBeat] = useState(0);
  const [silence, setSilence] = useState(0);

  useEffect(() => {
    setNodeId(start);
    setBeat(0);
    setSilence(0);
  }, [start]);

  const node = script[nodeId];
  const b = node.beats[Math.min(beat, node.beats.length - 1)];
  const last = beat >= node.beats.length - 1;
  const showChoices = last && node.choices && node.choices.length > 0;

  const go = (next: string, add = 0) => {
    const s = silence + add;
    setSilence(s);
    if (next.startsWith('exit:')) {
      onExit(next, s);
      return;
    }
    setNodeId(next);
    setBeat(0);
  };

  const advance = () => {
    if (overlay) return;
    if (!last) setBeat((n) => n + 1);
    else if (!node.choices?.length && node.next) go(node.next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        if (showChoices || overlay) return;
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const speaker = b.who ? t(NAMES[b.who]) : null;

  return (
    <div className={`stage${dim || overlay ? ' stage--dim' : ''}`}>
      <div className="stage__scene" onClick={advance}>
        <Background id={node.bg} />
        <div className="stage__cast">
          {node.cast?.map((c) => (
            <div key={c.id} className={`slot slot--${c.pos}${b.who && b.who !== c.id ? ' slot--quiet' : ''}`}>
              <Sprite id={c.id} gender={t.gender} framed={c.framed} />
            </div>
          ))}
        </div>
        {!overlay && (
          <div className={`dialog${b.who ? '' : ' dialog--narrator'}${b.who === 'gosokno' || b.who === 'krug' ? ' dialog--system' : ''}`} aria-live="polite">
            {speaker ? <div className="dialog__name">{speaker}</div> : null}
            <p className="dialog__text" key={`${nodeId}-${beat}`}>
              {t(b.text)}
            </p>
            {showChoices ? (
              <div className="dialog__choices" onClick={(e) => e.stopPropagation()}>
                {node.choices!.map((c, i) => (
                  <button key={i} className="choice" onClick={() => go(c.next, c.silence ?? 0)} autoFocus={i === 0}>
                    {t(c.text)}
                  </button>
                ))}
              </div>
            ) : (
              <div className="dialog__hint">▸ {t(HINT)}</div>
            )}
          </div>
        )}
      </div>
      {overlay ? <div className="stage__overlay">{overlay}</div> : null}
    </div>
  );
}
