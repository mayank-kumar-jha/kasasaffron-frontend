import React from 'react';
import { hasNewFlavourBadge } from '../data/chorizoFlavour';

const labels = { en: 'NEW', es: 'NUEVO', ca: 'NOU', cat: 'NOU' };

export default function NewFlavourBadge({ flavour, lang, className = '', compact = false }) {
  if (!hasNewFlavourBadge(flavour)) return null;

  return (
    <span
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#FBF3E6]/50 bg-gradient-to-r from-[#E6C587] to-[#B68C43] text-[#2A0006] font-bold tracking-[0.22em] whitespace-nowrap shadow-[0_6px_16px_rgba(20,0,6,0.45)] pointer-events-none ${compact ? 'h-6 px-3 text-[9px]' : 'h-[34px] px-[18px] text-xs'} ${className}`}
      style={{ fontFamily: 'Montserrat, sans-serif' }}
    >
      <span aria-hidden="true">✦</span>{labels[lang] || labels.en}
    </span>
  );
}
