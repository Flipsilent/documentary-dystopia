/**
 * Граф знаний: статичные JSON из data/graph (копия /data из проектной папки).
 * Здесь только типы и простые выборки; логики игры здесь нет.
 */
import articlesFile from '../data/graph/articles.json';
import casesFile from '../data/graph/cases.json';
import edgesFile from '../data/graph/edges.json';
import actionsFile from '../data/graph/game_actions.json';
import peopleFile from '../data/graph/people.json';
import regionsFile from '../data/graph/regions.json';
import sourcesFile from '../data/graph/sources.json';
import statsFile from '../data/graph/stats.json';

export type LText = { ru: string; en: string; pl?: string | null };

export interface Sanction {
  type: string;
  min_rub?: number | null;
  max_rub?: number | null;
  max_days?: number | null;
  max_hours?: number | null;
  min_months?: number | null;
  max_months?: number | null;
}

export interface ArticlePart {
  part: string;
  gist: string;
  sanctions_citizen: Sanction[] | string;
  extra?: string;
}

export interface Article {
  id: string;
  code: string;
  number: string;
  title: LText;
  explain: LText;
  parts: ArticlePart[];
  edition: string;
  chapter: number | null;
  rights_violated: string[];
  intl_assessment: { body: string; title: string; date: string; finding: LText; source: string }[];
  legal_nearby: LText | LText[] | null;
  help_links: { name: string; url: string; note?: string }[];
  sources: string[];
  verified_at: string;
}

export interface Case {
  id: string;
  person: string;
  articles: string[];
  region: string | null;
  chapter: number;
  year: number;
  summary: LText;
  verdict: {
    court: string | null;
    date: string | null;
    penalty: LText | null;
    fine_rub: number | null;
    prison_months: number | null;
    in_absentia: boolean;
  };
  sources: string[];
  verified_at: string;
}

export interface Person {
  id: string;
  display: string;
  name_display: 'initials' | 'public' | 'anonymous';
  profession: LText | null;
}

export interface Stat {
  id: string;
  article: string;
  year: number;
  period: string | null;
  metric: string;
  unit: 'cases' | 'persons' | 'rub';
  value: number | null;
  qualifier: 'at_least' | 'more_than' | 'hidden' | null;
  source: string;
  note: string | null;
}

export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: string;
  accessed: string;
}

export interface Edge {
  from: string;
  type: string;
  to: string;
  attrs?: { condition?: LText };
}

export interface GameAction {
  id: string;
  step: string;
  chapter: number;
  label: LText;
  triggers: string[];
  based_on: string[];
  trap?: boolean;
  legal?: boolean;
}

export interface Region {
  id: string;
  name: LText;
}

export const articles = (articlesFile as unknown as { articles: Article[] }).articles;
export const cases = casesFile as unknown as Case[];
export const edges = edgesFile as unknown as Edge[];
export const gameActions = actionsFile as unknown as GameAction[];
export const people = peopleFile as unknown as Person[];
export const regions = regionsFile as unknown as Region[];
export const sources = sourcesFile as unknown as Source[];
export const stats = statsFile as unknown as Stat[];

function index<T extends { id: string }>(list: T[]): Map<string, T> {
  return new Map(list.map((x) => [x.id, x]));
}

const articleIdx = index(articles);
const caseIdx = index(cases);
const actionIdx = index(gameActions);
const personIdx = index(people);
const regionIdx = index(regions);
const sourceIdx = index(sources);

export const getArticle = (id: string) => articleIdx.get(id);
export const getCase = (id: string) => caseIdx.get(id);
export const getAction = (id: string) => actionIdx.get(id);
export const getPerson = (id: string) => personIdx.get(id);
export const getRegion = (id: string) => regionIdx.get(id);
export const getSource = (id: string) => sourceIdx.get(id);

/** Куда статья эскалирует (КоАП → УК) и при каком условии. */
export function escalationsOf(articleId: string): Edge[] {
  return edges.filter((e) => e.type === 'ESCALATES_TO' && e.from === articleId);
}

export function statsFor(articleId: string): Stat[] {
  return stats.filter((s) => s.article === articleId).sort((a, b) => a.year - b.year);
}

/**
 * Дела для «Досье»: сначала те, на которых основаны действия игрока,
 * затем остальные дела главы по тем же статьям.
 */
export function casesForDossier(actionIds: string[], articleIds: string[], chapter: number): Case[] {
  const first = actionIds.flatMap((a) => getAction(a)?.based_on ?? []);
  const rest = cases
    .filter((c) => c.chapter === chapter && c.articles.some((a) => articleIds.includes(a)))
    .map((c) => c.id);
  const ids = [...new Set([...first, ...rest])];
  return ids.map((id) => getCase(id)).filter((c): c is Case => Boolean(c));
}

/** «Ст. 20.3 КоАП РФ» / «Art. 20.3 CAO» */
export function articleLabel(a: Article, lang: 'ru' | 'en'): string {
  if (lang === 'ru') return `ст. ${a.number} ${a.code} РФ`;
  const code = a.code === 'УК' ? 'Criminal Code' : 'Code of Administrative Offences';
  return `Art. ${a.number}, ${code}`;
}
