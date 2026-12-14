import type { BgId, CharId } from './types';
import type { Gender } from '../i18n';

/**
 * Временная графика прототипа: плоские силуэты и фоны в SVG.
 * Финальные иллюстрации (бюджет гранта) заменят эти компоненты один к одному.
 */

export function Background({ id }: { id: BgId }) {
  if (id === 'stairwell') return <Stairwell />;
  return <Kitchen night={id === 'kitchen-night'} />;
}

function Kitchen({ night }: { night: boolean }) {
  const lit = night ? [0, 3] : [0, 1, 2, 3, 4, 5, 6];
  const windows = [
    [470, 280], [520, 340], [630, 230], [690, 300], [720, 400], [820, 320], [940, 260],
  ];
  return (
    <svg className="bg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? '#0c1018' : '#1d2430'} />
          <stop offset="1" stopColor={night ? '#1e2126' : '#3b3f45'} />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#9fb8ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#9fb8ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill={night ? '#0d0e10' : '#16171a'} />
      <rect x="430" y="60" width="560" height="400" fill="url(#sky)" />
      <g fill={night ? '#15171b' : '#24272c'}>
        <rect x="450" y="240" width="130" height="220" />
        <rect x="600" y="180" width="160" height="280" />
        <rect x="790" y="270" width="120" height="190" />
        <rect x="920" y="220" width="70" height="240" />
      </g>
      <g fill="#c9a85a" opacity="0.75">
        {windows.filter((_, i) => lit.includes(i)).map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="14" height="10" />
        ))}
      </g>
      {/* ТЭЦ: две трубы и дым */}
      <rect x="845" y="100" width="22" height="170" fill={night ? '#1b1d21' : '#2d3036'} />
      <rect x="880" y="130" width="18" height="140" fill={night ? '#1b1d21' : '#2d3036'} />
      <ellipse cx="860" cy="80" rx="60" ry="20" fill="#4a4e55" opacity="0.4" />
      <rect x="420" y="50" width="580" height="420" fill="none" stroke="#0a0b0d" strokeWidth="22" />
      <rect x="705" y="50" width="12" height="420" fill="#0a0b0d" />
      <rect x="380" y="466" width="660" height="18" fill="#2a2724" />
      <rect x="0" y="484" width="1280" height="236" fill={night ? '#121110' : '#1b1a18'} />
      {/* чайник и телефон на подоконнике */}
      <path d="M560 466v-26a14 14 0 0 1 14-14h24a14 14 0 0 1 14 14v26z" fill="#3b3833" />
      <rect x="900" y="452" width="40" height="14" rx="3" fill="#0b0c0e" />
      {night ? <circle cx="920" cy="456" r="70" fill="url(#glow)" /> : null}
    </svg>
  );
}

function Stairwell() {
  return (
    <svg className="bg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1280" height="720" fill="#14161a" />
      {/* панелька */}
      <rect x="140" y="0" width="1000" height="470" fill="#2a2d32" />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 8 }, (_, c) => (
          <rect key={`${r}-${c}`} x={180 + c * 120} y={30 + r * 105} width="60" height="50" fill={(r * 8 + c) % 5 === 1 ? '#bfa060' : '#1b1d21'} opacity={(r * 8 + c) % 5 === 1 ? 0.7 : 1} />
        )),
      )}
      {/* подъезд */}
      <rect x="560" y="300" width="160" height="170" fill="#1a1c20" />
      <rect x="590" y="330" width="100" height="140" fill="#33302b" />
      <circle cx="640" cy="290" r="6" fill="#e6d7a8" />
      <path d="M560 300h160l-12-24H572z" fill="#202227" />
      {/* земля и яма теплотрассы */}
      <rect x="0" y="470" width="1280" height="250" fill="#1d1c1a" />
      <ellipse cx="760" cy="600" rx="300" ry="60" fill="#0b0b0b" />
      <rect x="700" y="585" width="120" height="14" fill="#3a3f44" />
      {/* сигнальная лента */}
      <g stroke="#b23a2f" strokeWidth="5" strokeDasharray="22 14">
        <path d="M440 560 L470 520 L1080 520 L1100 560" fill="none" />
      </g>
      <g fill="#3a3632">
        <rect x="466" y="520" width="6" height="60" />
        <rect x="1076" y="520" width="6" height="60" />
      </g>
    </svg>
  );
}

const TONES: Record<CharId, { skin: string; body: string; hair: string }> = {
  hero: { skin: '#9b958a', body: '#4d5560', hair: '#3a332c' },
  lesha: { skin: '#a39b8d', body: '#5c6a5a', hair: '#2b2722' },
  mom: { skin: '#a8a093', body: '#6a5a62', hair: '#8b857c' },
  neighbour: { skin: '#a19a8d', body: '#5e5047', hair: '#c9c4ba' },
  crush: { skin: '#a59c8f', body: '#5a5f73', hair: '#4a3a2e' },
  gosokno: { skin: '#000', body: '#000', hair: '#000' },
  krug: { skin: '#000', body: '#000', hair: '#000' },
};

/** Силуэт персонажа. Причёска различает героев до прихода иллюстратора. */
export function Sprite({ id, gender, framed = false }: { id: CharId; gender: Gender; framed?: boolean }) {
  const t = TONES[id];
  const long = (id === 'hero' && gender === 'f') || id === 'mom' || (id === 'crush' && gender === 'f');
  const scarf = id === 'neighbour';
  const figure = (
    <g>
      <path d="M40 460c6-150 50-230 120-230s114 80 120 230z" fill={t.body} />
      {long ? <path d="M95 190c-6 60-2 120 12 150h106c14-30 18-90 12-150z" fill={t.hair} /> : null}
      <circle cx="160" cy="150" r="62" fill={t.skin} />
      {scarf ? (
        <path d="M92 150c0-60 30-94 68-94s68 34 68 94c-10-30-36-50-68-50s-58 20-68 50z M100 170c10 50 110 50 120 0l6 40c-30 40-102 40-132 0z" fill={t.hair} />
      ) : (
        <path d={long ? 'M96 140c6-56 40-84 64-84s58 28 64 84c-24-26-50-34-64-34s-40 8-64 34z' : 'M100 130c8-44 34-66 60-66s52 22 60 66c-20-18-40-24-60-24s-40 6-60 24z'} fill={t.hair} />
      )}
    </g>
  );
  if (framed) {
    return (
      <svg className="sprite sprite--framed" viewBox="0 0 320 300" aria-hidden="true">
        <rect x="10" y="10" width="300" height="220" rx="10" fill="#0b0c0e" />
        <rect x="22" y="22" width="276" height="196" fill="#c9cdd3" />
        <svg x="22" y="22" width="276" height="196" viewBox="20 40 280 330" preserveAspectRatio="xMidYMid slice">
          <rect x="0" y="0" width="320" height="500" fill="#7f8a96" />
          {figure}
        </svg>
        <path d="M0 236h320l-20 30H20z" fill="#1d1f23" />
      </svg>
    );
  }
  return (
    <svg className="sprite" viewBox="0 0 320 460" aria-hidden="true">
      {figure}
    </svg>
  );
}
