/** 하찮은 선물상자. taps 0 → 매듭 풀림(1) → 리본 벗겨짐(2) → 뚜껑 날아감(3). */
export const TAPS_TO_OPEN = 3;

export default function GiftBox({ taps }: { taps: number }) {
  const open = taps >= TAPS_TO_OPEN;
  return (
    <svg className="gf-box" viewBox={open ? "28 82 184 136" : "28 28 184 190"} aria-hidden="true">
      <defs>
        <filter id="gf-wobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
      </defs>
      <g filter="url(#gf-wobble)" stroke="#222" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {open && <path d="M42 104 L56 88 H184 L198 104 Z" fill="#8f2a1c" />}
        <path d="M42 104 H198 L193 214 H47 Z" fill="#ea5b43" />
        {taps < 2 && <path d="M107 104 H133 V214 H107 Z" fill="#ffd866" />}

        {/* 얼굴 — 놀라다가 다 열리면 활짝 웃는다 */}
        <circle cx="86" cy="152" r="4.5" fill="#222" stroke="none" />
        <circle cx="154" cy="152" r="4.5" fill="#222" stroke="none" />
        {taps === 0 && <path d="M114 168 h12" fill="none" />}
        {taps === 1 && <path d="M113 168 q7 6 14 0" fill="none" />}
        {taps === 2 && <ellipse cx="120" cy="170" rx="7" ry="6" fill="#7d2015" />}
        {open && <path d="M106 163 H134 Q132 182 120 182 Q108 182 106 163 Z" fill="#7d2015" />}
        {taps >= 1 && <path d="M79 137 q7 -6 14 0 M147 137 q7 -6 14 0" fill="none" />}

        <g className={open ? "gf-lid gf-lid-off" : "gf-lid"}>
          <path d="M32 72 H208 V106 H32 Z" fill="#f4715a" />
          {taps < 2 && <path d="M107 72 H133 V106 H107 Z" fill="#ffd866" />}
          {taps === 0 && (
            <>
              <path d="M118 68 C92 28 58 34 66 56 C71 70 98 72 118 68 Z" fill="#ffd866" />
              <path d="M122 68 C148 28 182 34 174 56 C169 70 142 72 122 68 Z" fill="#ffd866" />
              <circle cx="120" cy="66" r="10" fill="#ffc52e" />
            </>
          )}
          {taps === 1 && (
            <>
              <path d="M116 66 C98 48 70 62 58 92" fill="none" stroke="#222" strokeWidth="15" />
              <path d="M116 66 C98 48 70 62 58 92" fill="none" stroke="#ffd866" strokeWidth="8" />
              <path d="M124 66 C142 48 170 62 182 92" fill="none" stroke="#222" strokeWidth="15" />
              <path d="M124 66 C142 48 170 62 182 92" fill="none" stroke="#ffd866" strokeWidth="8" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}
