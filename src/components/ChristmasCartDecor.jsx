/**
 * Purely decorative luxury Christmas motifs for the Hero & Cart / Checkout card.
 * Matches Kasa Saffron's burgundy (#4A0E1A / #7f1323), saffron gold (#E6C587 / #B8893A),
 * and deep pine (#1e5631) palette.
 */

export function FestiveGarlandHeader() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none w-full overflow-visible relative -mt-6 md:-mt-8 mb-3"
      style={{ height: '54px' }}
    >
      <svg
        viewBox="0 0 400 72"
        className="w-full h-[64px] -mt-[10px] drop-shadow-[0_4px_8px_rgba(40,10,16,0.22)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="kasaGoldBell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF0C4" />
            <stop offset="45%" stopColor="#E6C587" />
            <stop offset="100%" stopColor="#9C6F25" />
          </linearGradient>
          <linearGradient id="kasaRibbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D6324A" />
            <stop offset="55%" stopColor="#991B2E" />
            <stop offset="100%" stopColor="#5C0D19" />
          </linearGradient>
          <linearGradient id="kasaPine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2D6A4F" />
            <stop offset="100%" stopColor="#143D29" />
          </linearGradient>
        </defs>

        {/* Draped pine garland swoops */}
        <path
          d="M-4 14 Q100 44 200 22 Q300 44 404 14"
          stroke="#1B4332"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M-4 12 Q100 40 200 18 Q300 40 404 12"
          stroke="url(#kasaPine)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Pine needle tufts */}
        {[24, 54, 86, 118, 150, 250, 282, 314, 346, 376].map((x, idx) => {
          const y = x < 200 ? 18 + Math.sin((x / 200) * Math.PI) * 14 : 18 + Math.sin(((400 - x) / 200) * Math.PI) * 14;
          const tilt = idx % 2 === 0 ? -18 : 18;
          return (
            <g key={x} transform={`translate(${x}, ${y}) rotate(${tilt})`}>
              <path d="M0 0 L-5 10 M0 0 L0 12 M0 0 L5 10" stroke="#2D6A4F" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          );
        })}

        {/* Delicate gold fairy-light beads along the garland */}
        {[40, 82, 128, 168, 232, 272, 318, 360].map((x, i) => {
          const y = x < 200 ? 22 + Math.sin((x / 200) * Math.PI) * 15 : 22 + Math.sin(((400 - x) / 200) * Math.PI) * 15;
          return (
            <circle
              key={`light-${x}`}
              cx={x}
              cy={y}
              r={i % 2 === 0 ? 3.2 : 2.6}
              fill={i % 2 === 0 ? '#FFE8A3' : '#FFF8DC'}
              className="kasa-fairy-light"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          );
        })}

        {/* Holly berry clusters */}
        {[[64, 29], [142, 31], [258, 31], [336, 29]].map(([x, y]) => (
          <g key={`berry-${x}`}>
            <circle cx={x - 3} cy={y} r="3" fill="#B71C32" />
            <circle cx={x + 3} cy={y + 1} r="2.8" fill="#C92A3E" />
            <circle cx={x} cy={y - 3.2} r="2.6" fill="#991B2E" />
            <circle cx={x - 3.8} cy={y - 1} r="0.9" fill="#FFD1D8" opacity="0.85" />
          </g>
        ))}

        {/* Two swaying golden Christmas bells hanging under the center bow */}
        <g className="kasa-bell-swing-left" style={{ transformOrigin: '194px 28px' }}>
          <path
            d="M188 26 C181 29 175 42 170 49 L196 54 C197 44 195 31 188 26 Z"
            fill="url(#kasaGoldBell)"
            stroke="#8A611C"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <ellipse cx="183" cy="51.5" rx="13" ry="3.2" transform="rotate(11 183 51.5)" fill="#8A611C" opacity="0.35" />
          <circle cx="181" cy="53" r="3" fill="#FFF0C4" stroke="#8A611C" strokeWidth="0.9" />
          <path d="M180 34 Q177 41 175 46" stroke="#FFFDF2" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </g>

        <g className="kasa-bell-swing-right" style={{ transformOrigin: '206px 28px' }}>
          <path
            d="M212 26 C219 29 225 42 230 49 L204 54 C203 44 205 31 212 26 Z"
            fill="url(#kasaGoldBell)"
            stroke="#8A611C"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <ellipse cx="217" cy="51.5" rx="13" ry="3.2" transform="rotate(-11 217 51.5)" fill="#8A611C" opacity="0.35" />
          <circle cx="219" cy="53" r="3" fill="#FFF0C4" stroke="#8A611C" strokeWidth="0.9" />
          <path d="M220 34 Q223 41 225 46" stroke="#FFFDF2" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Crimson velvet bow center */}
        <path d="M196 24 L184 36 L191 34 L199 27 Z" fill="url(#kasaRibbon)" />
        <path d="M204 24 L216 36 L209 34 L201 27 Z" fill="url(#kasaRibbon)" />
        <path
          d="M200 21 C190 10 171 14 176 25 C179 31 191 27 200 23 Z"
          fill="url(#kasaRibbon)"
          stroke="#4A0E1A"
          strokeWidth="0.9"
        />
        <path
          d="M200 21 C210 10 229 14 224 25 C221 31 209 27 200 23 Z"
          fill="url(#kasaRibbon)"
          stroke="#4A0E1A"
          strokeWidth="0.9"
        />
        <circle cx="200" cy="22" r="5" fill="#B71C32" stroke="#E6C587" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function FestiveChristmasTree({ size = 86, className = '', style = {} }) {
  return (
    <img
      src="/Images/christmas-tree.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      width={Math.round(size * 0.64)}
      height={size}
      className={`select-none pointer-events-none object-contain ${className || 'mx-auto'}`}
      style={{
        width: className ? undefined : `${Math.round(size * 0.64)}px`,
        height: className ? undefined : `${size}px`,
        filter: 'drop-shadow(0 8px 16px rgba(42, 18, 12, 0.28))',
        ...style,
      }}
    />
  );
}

export function FestiveMiniBell({ className = '', size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`kasa-bell-swing-left ${className}`}
      style={{ transformOrigin: '50% 18%' }}
    >
      <path d="M14 5 C9 5 6 10 6 16 L4 20 L24 20 L22 16 C22 10 19 5 14 5 Z" fill="#E6C587" stroke="#9C6F25" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="14" cy="22" r="2.3" fill="#B8893A" />
      <path d="M14 5 C11 2 7 3 8 6 C9 7 12 6 14 5 Z" fill="#B71C32" />
      <path d="M14 5 C17 2 21 3 20 6 C19 7 16 6 14 5 Z" fill="#B71C32" />
      <circle cx="14" cy="5.5" r="1.6" fill="#E6C587" />
    </svg>
  );
}

export function FestiveCornerSnowflake({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke="#B8893A" strokeWidth="1.4" strokeLinecap="round">
        <line x1="24" y1="4" x2="24" y2="44" />
        <line x1="4" y1="24" x2="44" y2="24" />
        <line x1="10" y1="10" x2="38" y2="38" />
        <line x1="38" y1="10" x2="10" y2="38" />
        <path d="M24 10 L20 6 M24 10 L28 6" />
        <path d="M24 38 L20 42 M24 38 L28 42" />
        <path d="M10 24 L6 20 M10 24 L6 28" />
        <path d="M38 24 L42 20 M38 24 L42 28" />
        <circle cx="24" cy="24" r="3" fill="#E6C587" fillOpacity="0.4" />
      </g>
    </svg>
  );
}
