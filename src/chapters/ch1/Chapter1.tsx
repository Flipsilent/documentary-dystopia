import { useState } from 'react';
import { Protocol } from '../../components/Protocol';
import type { ChapterOutcome } from '../../game/state';
import { getAction } from '../../graph';
import { useT } from '../../i18n';
import { SceneRunner } from '../../story/SceneRunner';
import { T } from './content';
import { KrugApp, type KrugResult } from './KrugApp';
import { CH1_SCRIPT } from './script';

/**
 * Глава 1 «Анкета»: сцены (подъезд, кухня, звонок Лёши) → телефон с «Кругом» поверх сцены →
 * ночь: протокол или тишина → протокол (S1-08) → App показывает «Досье» (S1-09).
 */
type Phase = { kind: 'scenes'; start: string } | { kind: 'phone' } | { kind: 'protocol' };

export function Chapter1({ onFinish }: { onFinish: (o: ChapterOutcome) => void }) {
  const t = useT();
  const [phase, setPhase] = useState<Phase>({ kind: 'scenes', start: 'stair' });
  const [silence, setSilence] = useState(0);
  const [result, setResult] = useState<KrugResult | null>(null);

  const finish = (r: KrugResult, extraSilence = 0) =>
    onFinish({ chapter: 1, actions: r.actions, silence: silence + r.silence + extraSilence, submitted: r.submitted });

  const onSceneExit = (exit: string, s: number) => {
    if (exit === 'exit:phone') {
      setSilence((x) => x + s);
      setPhase({ kind: 'phone' });
    } else if (exit === 'exit:protocol') {
      setSilence((x) => x + s);
      setPhase({ kind: 'protocol' });
    } else if (exit === 'exit:dossier' && result) {
      finish(result, s);
    }
  };

  const onPhoneDone = (r: KrugResult) => {
    setResult(r);
    setPhase({ kind: 'scenes', start: r.submitted ? 'night-empty' : 'night' });
  };

  if (phase.kind === 'protocol' && result) {
    const articleIds = [...new Set(result.actions.flatMap((a) => getAction(a)?.triggers ?? []))];
    const today = new Date().toLocaleDateString(t.lang === 'ru' ? 'ru-RU' : 'en-GB');
    return (
      <div className="ch1-verdict">
        <Protocol
          number="58 АП 0417"
          date={today}
          place={t(T.protocolPlaceValue)}
          who={`${result.profile.name}, ${t(T.whoValue)}`}
          facts={result.actions.map((a) => t(T.facts[a]))}
          quote={result.profile.about.trim() || undefined}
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
        <button className="btn-world" onClick={() => finish(result)}>
          {t(T.toDossier)}
        </button>
      </div>
    );
  }

  return (
    <SceneRunner
      script={CH1_SCRIPT}
      start={phase.kind === 'scenes' ? phase.start : 'phone'}
      onExit={onSceneExit}
      overlay={phase.kind === 'phone' ? <KrugApp onDone={onPhoneDone} /> : undefined}
    />
  );
}
