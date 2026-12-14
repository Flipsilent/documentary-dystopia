import { describe, expect, it } from 'vitest';
import { CH1_SCRIPT } from './script';

describe('сценарий главы 1', () => {
  const targets = Object.values(CH1_SCRIPT).flatMap((n) => [n.next, ...(n.choices ?? []).map((c) => c.next)]).filter(Boolean) as string[];

  it('все переходы ведут к существующим сценам или выходам', () => {
    for (const t of targets) {
      if (!t.startsWith('exit:')) expect(CH1_SCRIPT[t], t).toBeDefined();
    }
  });

  it('у каждой сцены есть продолжение (кроме фона под телефоном)', () => {
    for (const n of Object.values(CH1_SCRIPT)) {
      if (n.id === 'phone') continue;
      expect(Boolean(n.next) || (n.choices?.length ?? 0) > 0, n.id).toBe(true);
    }
  });

  it('из истории можно попасть в телефон, к протоколу и в досье', () => {
    expect(targets).toEqual(expect.arrayContaining(['exit:phone', 'exit:protocol', 'exit:dossier']));
  });
});
