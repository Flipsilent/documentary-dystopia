import type { ReactNode } from 'react';
import './phone.css';

/** Телефон героя: вся жизнь в нём, и он же игровой интерфейс. */
export function Phone({ children, time = '16:04', tone = 'light', shake = false }: { children: ReactNode; time?: string; tone?: 'light' | 'dark'; shake?: boolean }) {
  return (
    <div className={`phone phone--${tone}${shake ? ' phone--shake' : ''}`}>
      <div className="phone__status" aria-hidden="true">
        <span>{time}</span>
        <span className="phone__icons">▂▄▆ ◔</span>
      </div>
      <div className="phone__screen">{children}</div>
    </div>
  );
}

const AVATAR_COLORS = ['#7c8ea6', '#a68a7c', '#7ca692', '#9a7ca6'];
export const AVATAR_COUNT = AVATAR_COLORS.length;

/**
 * Аватары из готового набора: игрок не загружает своё фото.
 * Радуга стилизована (приглушённые полосы), чтобы сама игра не показывала символ буквально.
 */
export function Avatar({ index, frame, size = 64 }: { index: number; frame: string; size?: number }) {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <span className={`avatar avatar--${frame}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
        <rect width="64" height="64" fill={color} />
        <circle cx="32" cy="25" r="11" fill="#f1ede6" opacity="0.85" />
        <path d="M12 60c2-13 10-20 20-20s18 7 20 20z" fill="#f1ede6" opacity="0.85" />
      </svg>
    </span>
  );
}

/** «Фото 2016 года» из ловушки: двор, человек, флаг в окне. Флаг стилизован. */
export function OldPhoto() {
  return (
    <svg viewBox="0 0 160 110" className="old-photo" role="img" aria-label="2016">
      <rect width="160" height="110" fill="#b9b2a5" />
      <rect x="10" y="12" width="70" height="88" fill="#8d877c" />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={18 + c * 30} y={20 + r * 26} width="22" height="18" fill="#cfc9bd" />))}
      {['#b86b63', '#c29a63', '#bdb36d', '#7fa37a', '#6f8fa8', '#8f78a0'].map((c, i) => (
        <rect key={c} x="48" y={46 + i * 3} width="22" height="3" fill={c} />
      ))}
      <circle cx="118" cy="52" r="11" fill="#6f6a62" />
      <path d="M98 100c2-22 10-34 20-34s18 12 20 34z" fill="#6f6a62" />
    </svg>
  );
}
