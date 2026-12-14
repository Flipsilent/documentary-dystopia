import type { Gender, Lang } from '../i18n';
import { getAction } from '../graph';

/** Экраны вертикального среза. Главы 2–7 добавятся сюда же. */
export type Phase = 'intro' | 'prologue' | 'chapter1' | 'dossier1' | 'end';

/** Запись в скрытой шкале «Дело»: действие игрока и статьи, которые оно включило. */
export interface DeloEntry {
  actionId: string;
  chapter: number;
  articles: string[];
}

export interface ChapterOutcome {
  chapter: number;
  /** id действий из game_actions.json, которые сработали */
  actions: string[];
  /** сколько раз игрок уступил интерфейсу (шкала «Тишина») */
  silence: number;
  /** игрок прошёл ветку подчинения и протокола не было */
  submitted: boolean;
}

/**
 * Всё состояние игры живёт только в памяти вкладки.
 * Ни localStorage, ни сервера: закрыл вкладку — следов нет.
 */
export interface GameState {
  lang: Lang;
  gender: Gender;
  phase: Phase;
  delo: DeloEntry[];
  silence: number;
  outcomes: ChapterOutcome[];
}

export type GameEvent =
  | { type: 'setLang'; lang: Lang }
  | { type: 'go'; phase: Phase }
  | { type: 'chooseGender'; gender: Gender }
  | { type: 'finishChapter'; outcome: ChapterOutcome }
  | { type: 'restart' };

export function initialState(lang: Lang = 'ru'): GameState {
  return { lang, gender: 'f', phase: 'intro', delo: [], silence: 0, outcomes: [] };
}

export function reducer(state: GameState, ev: GameEvent): GameState {
  switch (ev.type) {
    case 'setLang':
      return { ...state, lang: ev.lang };
    case 'go':
      return { ...state, phase: ev.phase };
    case 'chooseGender':
      return { ...state, gender: ev.gender, phase: 'chapter1' };
    case 'finishChapter': {
      const { outcome } = ev;
      const entries: DeloEntry[] = outcome.submitted
        ? []
        : outcome.actions.map((id) => ({
            actionId: id,
            chapter: outcome.chapter,
            articles: getAction(id)?.triggers ?? [],
          }));
      return {
        ...state,
        phase: `dossier${outcome.chapter}` as Phase,
        delo: [...state.delo, ...entries],
        silence: state.silence + outcome.silence,
        outcomes: [...state.outcomes.filter((o) => o.chapter !== outcome.chapter), outcome],
      };
    }
    case 'restart':
      return initialState(state.lang);
  }
}

/** Статьи, которые уже есть в «Деле» (для эскалации КоАП → УК в следующих главах). */
export function articlesInDelo(state: GameState): Set<string> {
  return new Set(state.delo.flatMap((d) => d.articles));
}
