import React, { useId } from 'react';

/** A gold coin in the shape of a croqueta. */
export default function CroquettaCoin({ size = 24, className = '' }) {
  const gold = `croquetta-gold-${useId()}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE9A8" />
          <stop offset="0.45" stopColor="#E8AE3C" />
          <stop offset="1" stopColor="#A8661A" />
        </linearGradient>
      </defs>
      <g transform="rotate(-24 16 16)">
        <rect x="1.5" y="9" width="29" height="17" rx="8.5" fill="#7A4510" />
        <rect x="1.5" y="6.5" width="29" height="17" rx="8.5" fill={`url(#${gold})`} stroke="#8A5214" strokeWidth="1" />
        <rect x="4.5" y="9.5" width="23" height="11" rx="5.5" fill="none" stroke="#FFF3C9" strokeWidth="1" strokeDasharray="1.6 1.4" />
        <path d="M16 11.2 L17.3 13.8 L20.2 14.2 L18.1 16.2 L18.6 19 L16 17.7 L13.4 19 L13.9 16.2 L11.8 14.2 L14.7 13.8 Z" fill="#8A3B12" />
        <circle cx="8.6" cy="13" r="0.9" fill="#8A5214" />
        <circle cx="9.8" cy="17.4" r="0.7" fill="#8A5214" />
        <circle cx="23" cy="12.6" r="0.7" fill="#8A5214" />
        <circle cx="23.6" cy="17" r="0.9" fill="#8A5214" />
      </g>
    </svg>
  );
}
