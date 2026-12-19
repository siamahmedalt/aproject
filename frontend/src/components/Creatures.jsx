/* SVG drawings for the pigeons and butterflies. */

// Side view facing left. Colors come from CSS variables so each pigeon can differ.
export function PigeonSvg({ body = "#d9d4f0", wing = "#efeafc", shade = "#b9b1dc" }) {
  return (
    <svg viewBox="0 0 60 44" aria-hidden="true" style={{ "--wing": wing }}>
      <path d="M44 22 L58 17 L57 29 Z" fill={shade} />
      <ellipse cx="30" cy="25" rx="18" ry="11" fill={body} />
      <path d="M18 22 Q22 32 36 33 Q26 28 22 20 Z" fill={shade} />
      <circle cx="13" cy="15" r="8" fill={body} />
      <path d="M9 19 Q14 23 19 21 Q15 17 11 17 Z" fill="#7fd3c0" opacity=".85" />
      <path d="M5 13.5 L-0.5 16 L5 17.5 Z" fill="#f39fc3" />
      <circle cx="11" cy="13" r="1.8" fill="#2d1450" />
      <circle cx="10.4" cy="12.4" r=".6" fill="#fff" />
      <g className="pigeon-wing">
        <path d="M22 22 Q30 0 48 4 Q42 14 36 22 Z" fill={wing} stroke={shade} strokeWidth="1" />
        <path d="M40 8 L46 6 M37 12 L44 11" stroke={shade} strokeWidth="1" />
      </g>
    </svg>
  );
}

// Top view, head pointing up. Rotate the wrapper to steer.
export function ButterflySvg({ main, dark }) {
  return (
    <svg viewBox="-30 -26 60 52" aria-hidden="true">
      <g className="bf-wing bf-left">
        <path d="M-1 -2 C-14 -26 -32 -20 -26 -4 C-23 4 -10 4 -1 0 Z" fill={main} stroke={dark} strokeWidth="1.6" />
        <path d="M-1 1 C-12 4 -24 12 -16 21 C-10 26 -3 14 -1 3 Z" fill={main} stroke={dark} strokeWidth="1.6" />
        <circle cx="-17" cy="-10" r="3.4" fill="#fff" opacity=".85" />
        <circle cx="-12" cy="13" r="2.2" fill={dark} opacity=".7" />
      </g>
      <g className="bf-wing bf-right">
        <path d="M1 -2 C14 -26 32 -20 26 -4 C23 4 10 4 1 0 Z" fill={main} stroke={dark} strokeWidth="1.6" />
        <path d="M1 1 C12 4 24 12 16 21 C10 26 3 14 1 3 Z" fill={main} stroke={dark} strokeWidth="1.6" />
        <circle cx="17" cy="-10" r="3.4" fill="#fff" opacity=".85" />
        <circle cx="12" cy="13" r="2.2" fill={dark} opacity=".7" />
      </g>
      <ellipse cx="0" cy="2" rx="2.2" ry="12" fill="#3b2314" />
      <path d="M-1 -9 Q-5 -18 -8 -21 M1 -9 Q5 -18 8 -21" stroke="#3b2314" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

export const BUTTERFLY_COLORS = [
  { main: "#ffd43b", dark: "#e67700" }, // yellow
  { main: "#69db7c", dark: "#2b8a3e" }, // green
  { main: "#b07a4f", dark: "#5c3a1e" }, // brown
  { main: "#4dabf7", dark: "#1864ab" }, // blue
];

export function randomPigeonColors() {
  const h = Math.floor(Math.random() * 360);
  return {
    body: `hsl(${h} 70% 78%)`,
    wing: `hsl(${(h + 25) % 360} 85% 90%)`,
    shade: `hsl(${h} 45% 58%)`,
  };
}
