/**
 * Purely decorative luxury Christmas motifs for the Hero & Cart / Checkout card.
 * Matches Kasa Saffron's burgundy (#4A0E1A / #7f1323), saffron gold (#E6C587 / #B8893A),
 * and deep pine (#1e5631) palette.
 */

export function FestiveGarlandHeader() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none -mx-6 -mt-6 md:-mx-8 md:-mt-8 mb-2 rounded-t-3xl overflow-hidden relative"
    >
      <img
        src="/Images/christmas-garland.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-full h-auto block object-cover object-top select-none pointer-events-none"
        style={{
          filter: 'drop-shadow(0 6px 10px rgba(48, 16, 18, 0.16))',
        }}
      />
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
