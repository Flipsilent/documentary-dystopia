import type { Text } from '../i18n';

/**
 * Сценарий визуальной новеллы: узлы-сцены с фоном, персонажами,
 * репликами и выборами. Узел ведёт к другому узлу или к выходу ('exit:…'),
 * где управление возвращается главе (телефон, протокол, досье).
 */
export type CharId = 'hero' | 'lesha' | 'mom' | 'neighbour' | 'crush' | 'gosokno' | 'krug';
export type BgId = 'stairwell' | 'kitchen' | 'kitchen-night';
export type SlotPos = 'left' | 'center' | 'right';

export interface CastSlot {
  id: CharId;
  pos: SlotPos;
  /** Лёша на видеосвязи: спрайт в рамке ноутбука */
  framed?: boolean;
}

export interface Beat {
  /** нет who → говорит рассказчик */
  who?: CharId;
  text: Text;
}

export interface Choice {
  text: Text;
  next: string;
  /** +1 к «Тишине»: герой уступил */
  silence?: number;
}

export interface SceneNode {
  id: string;
  bg: BgId;
  cast?: CastSlot[];
  beats: Beat[];
  choices?: Choice[];
  next?: string;
}

export type Script = Record<string, SceneNode>;
