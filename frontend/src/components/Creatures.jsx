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

// A small heart with butterfly wings. Top view, pointing up; rotate the wrapper to steer.
export function WingedHeartSvg({ color, wing }) {
  return (
    <svg viewBox="-30 -24 60 48" aria-hidden="true">
      <g className="bf-wing bf-left">
        <path d="M-6 -4 C-16 -22 -30 -16 -26 -4 C-23 4 -14 4 -6 0 Z" fill={wing} stroke={color} strokeWidth="1.4" opacity=".95" />
        <path d="M-6 2 C-16 4 -24 12 -17 18 C-12 21 -7 12 -6 4 Z" fill={wing} stroke={color} strokeWidth="1.4" opacity=".9" />
      </g>
      <g className="bf-wing bf-right">
        <path d="M6 -4 C16 -22 30 -16 26 -4 C23 4 14 4 6 0 Z" fill={wing} stroke={color} strokeWidth="1.4" opacity=".95" />
        <path d="M6 2 C16 4 24 12 17 18 C12 21 7 12 6 4 Z" fill={wing} stroke={color} strokeWidth="1.4" opacity=".9" />
      </g>
      <path d="M0 14 C-14 4 -13 -9 -6 -10 C-3 -10.5 -1 -8.5 0 -6 C1 -8.5 3 -10.5 6 -10 C13 -9 14 4 0 14 Z" fill={color} />
      <ellipse cx="-4.5" cy="-5" rx="2.2" ry="1.4" fill="#fff" opacity=".7" transform="rotate(-30 -4.5 -5)" />
    </svg>
  );
}

export function randomHeartColors() {
  const h = Math.floor(Math.random() * 360);
  return { color: `hsl(${h} 85% 60%)`, wing: `hsl(${h} 90% 92%)` };
}

/*
 * The white letter-carrying pigeon, shaded with gradients so it looks 3D.
 * Side view facing left. `children` is drawn hanging from its feet.
 */
export function WhitePigeon3D() {
  return (
    <svg viewBox="0 0 240 170" aria-hidden="true" className="white-pigeon">
      <defs>
        <radialGradient id="wp-body" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#f4f3fb" />
          <stop offset="1" stopColor="#c9c6dc" />
        </radialGradient>
        <radialGradient id="wp-head" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6d3e6" />
        </radialGradient>
        <linearGradient id="wp-wing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".7" stopColor="#eceaf6" />
          <stop offset="1" stopColor="#c4c0d8" />
        </linearGradient>
        <linearGradient id="wp-wing-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3e0ef" />
          <stop offset="1" stopColor="#aaa5c4" />
        </linearGradient>
        <linearGradient id="wp-tail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ecebf5" />
          <stop offset="1" stopColor="#bdb8d3" />
        </linearGradient>
      </defs>

      {/* far wing, darker so it reads as behind the body */}
      <g className="wp-wing-far">
        <path d="M120 84 C128 40 160 14 206 18 C188 34 176 52 160 82 Z" fill="url(#wp-wing-back)" />
      </g>

      {/* tail */}
      <path d="M160 92 L226 76 L222 92 L228 104 L160 108 Z" fill="url(#wp-tail)" />
      <path d="M176 94 L222 86 M178 100 L224 98" stroke="#b3aecb" strokeWidth="1.5" />

      {/* body */}
      <ellipse cx="122" cy="98" rx="58" ry="32" fill="url(#wp-body)" />
      <path d="M78 104 C92 126 132 132 162 116 C140 124 104 124 82 100 Z" fill="#cfcbe0" opacity=".7" />

      {/* feet */}
      <path d="M112 128 L108 142 M108 142 L102 146 M108 142 L110 148 M132 128 L130 142 M130 142 L124 146 M130 142 L133 148"
        stroke="#f28bb0" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* head and neck */}
      <path d="M70 82 C66 64 80 52 94 58 C104 62 106 78 98 96 Z" fill="url(#wp-body)" />
      <circle cx="78" cy="58" r="20" fill="url(#wp-head)" />
      <path d="M62 52 L46 57 L62 62 Z" fill="#f6a3c2" />
      <path d="M62 52 C60 50 58 50 58 52" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="72" cy="54" r="4.2" fill="#2b1838" />
      <circle cx="70.6" cy="52.6" r="1.4" fill="#fff" />
      <circle cx="72" cy="54" r="6" fill="none" stroke="#f6a3c2" strokeWidth="1.2" opacity=".7" />
      <ellipse cx="86" cy="66" rx="7" ry="4" fill="#ffd6e6" opacity=".6" />

      {/* near wing with feathers */}
      <g className="wp-wing-near">
        <path d="M100 86 C104 34 146 4 200 10 C186 26 178 40 170 58 C162 74 150 88 128 96 Z" fill="url(#wp-wing)" stroke="#bdb8d3" strokeWidth="1.2" />
        <path d="M150 30 L196 14 M146 42 L190 28 M140 56 L182 44 M132 70 L172 60" stroke="#c4c0d8" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M110 80 C120 56 140 40 166 34" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".9" />
      </g>
    </svg>
  );
}
