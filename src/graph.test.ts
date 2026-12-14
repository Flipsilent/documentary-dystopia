import { describe, expect, it } from 'vitest';
import { articles, cases, edges, gameActions, getArticle, getCase, getPerson, getSource, people, sources } from './graph';

/**
 * Проверки целостности графа: правило «каждое наказуемое действие игрока
 * опирается на реальное дело» (BASED_ON) и ссылки между узлами не битые.
 */
describe('граф знаний', () => {
  it('id уникальны', () => {
    for (const list of [articles, cases, people, sources, gameActions] as { id: string }[][]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('у наказуемых действий глав 1–5 есть реальное дело (BASED_ON)', () => {
    const missing = gameActions
      .filter((a) => a.chapter <= 5 && a.triggers.length > 0 && !a.legal)
      .filter((a) => a.based_on.length === 0 && !('todo' in a))
      .map((a) => a.id);
    expect(missing).toEqual([]);
  });

  it('все действия главы 1 привязаны к делам и статьям', () => {
    const ch1 = gameActions.filter((a) => a.chapter === 1);
    expect(ch1.length).toBeGreaterThan(0);
    for (const a of ch1) {
      expect(a.based_on.length, a.id).toBeGreaterThan(0);
      for (const c of a.based_on) expect(getCase(c), `${a.id} → ${c}`).toBeDefined();
      for (const t of a.triggers) expect(getArticle(t), `${a.id} → ${t}`).toBeDefined();
    }
  });

  it('дела ссылаются на существующих людей, статьи и источники', () => {
    for (const c of cases) {
      expect(getPerson(c.person), c.id).toBeDefined();
      for (const a of c.articles) expect(getArticle(a), `${c.id} → ${a}`).toBeDefined();
      for (const s of c.sources) expect(getSource(s), `${c.id} → ${s}`).toBeDefined();
    }
  });

  it('полное имя показывается только у публичных людей', () => {
    for (const p of people) {
      if (p.name_display === 'initials') expect(p.display, p.id).toMatch(/^([A-ZА-ЯЁ]\.\s?)+$/u);
    }
  });

  it('эскалации ведут из КоАП в УК', () => {
    for (const e of edges.filter((x) => x.type === 'ESCALATES_TO')) {
      expect(getArticle(e.from)?.code, e.from).toBe('КоАП');
      expect(getArticle(e.to)?.code, e.to).toBe('УК');
    }
  });
});
