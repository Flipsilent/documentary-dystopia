import { describe, expect, it } from 'vitest';
import { ACT_OLD_PHOTO, ACT_RAINBOW, ACT_SAME_SEX, defaultProfile, evaluateProfile, forcedLookingFor } from './logic';
import { initialState, reducer } from '../../game/state';

describe('глава 1: анкета', () => {
  it('осторожная анкета всё равно попадает в ловушку (фото 2016)', () => {
    expect(evaluateProfile(defaultProfile('f'), 'f')).toEqual({ actions: [ACT_OLD_PHOTO], trap: true });
  });

  it('Вера ищет женщину → 6.21; Виктор ищет мужчину → 6.21', () => {
    expect(evaluateProfile({ ...defaultProfile('f'), lookingFor: 'woman' }, 'f').actions).toEqual([ACT_SAME_SEX]);
    expect(evaluateProfile({ ...defaultProfile('m'), lookingFor: 'man' }, 'm').actions).toEqual([ACT_SAME_SEX]);
    expect(evaluateProfile({ ...defaultProfile('m'), lookingFor: 'woman' }, 'm').trap).toBe(true);
  });

  it('радужная рамка → 20.3; обе ветки сразу → две статьи', () => {
    const p = { ...defaultProfile('f'), lookingFor: 'woman' as const, frame: 'rainbow' as const };
    expect(evaluateProfile(p, 'f').actions).toEqual([ACT_SAME_SEX, ACT_RAINBOW]);
  });

  it('интерфейс переключает выбор на противоположный пол', () => {
    expect(forcedLookingFor('f')).toBe('man');
    expect(forcedLookingFor('m')).toBe('woman');
  });
});

describe('шкалы «Дело» и «Тишина»', () => {
  it('протокол пишется в «Дело» со статьями из графа', () => {
    const s = reducer(initialState(), { type: 'finishChapter', outcome: { chapter: 1, actions: [ACT_RAINBOW], silence: 0, submitted: false } });
    expect(s.delo).toEqual([{ actionId: ACT_RAINBOW, chapter: 1, articles: ['koap-20.3'] }]);
    expect(s.phase).toBe('dossier1');
  });

  it('подчинение не пишет в «Дело», но копит «Тишину»', () => {
    const s = reducer(initialState(), { type: 'finishChapter', outcome: { chapter: 1, actions: [ACT_SAME_SEX], silence: 1, submitted: true } });
    expect(s.delo).toEqual([]);
    expect(s.silence).toBe(1);
  });
});
