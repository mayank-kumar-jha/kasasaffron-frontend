import React from 'react';
import { useTranslation } from 'react-i18next';
import CroquettaCoin from './CroquettaCoin';

/** Coin balance, progress and free-pack picker inside the order summary. */
export default function CoinsPanel({ coins, signedIn, total, hasItems, options, rewardId, onPick, locked, nameOf }) {
  const { t } = useTranslation();
  if (!coins.enabled) return null;

  const { coinsPerOrder, coinsPerReward: cost, minOrderToEarn, rewardSize: size, allowFreeOnlyOrder } = coins.config;
  const reached = coins.balance >= cost;
  const short = minOrderToEarn - total;

  return (
    <div className="mb-6 rounded-2xl border border-[#E6C587]/50 bg-gradient-to-b from-[#FFFDF7] to-[#FCF3DC] p-4 relative z-10">
      <div className="flex items-center gap-2 mb-2">
        <CroquettaCoin size={28} />
        <h3 className="text-sm font-bold text-[#4A0E1A]">{t('coins.name')}</h3>
        {signedIn && <span className="ml-auto text-sm font-bold text-[#B8893A]">{t('coins.balance', { count: coins.balance })}</span>}
      </div>

      {!signedIn ? (
        <p className="text-xs text-[#4A0E1A]/70 leading-relaxed">{t('coins.guest', { count: coinsPerOrder, cost, size })}</p>
      ) : (
        <>
          <div className="h-2 rounded-full bg-[#E6C587]/30 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={cost} aria-valuenow={Math.min(coins.balance, cost)}>
            <div className="h-full bg-[#B8893A] transition-all duration-500" style={{ width: `${Math.min(100, (coins.balance / cost) * 100)}%` }} />
          </div>
          <p className="text-[11px] text-[#4A0E1A]/70 mt-1.5">{t('coins.progress', { balance: coins.balance, cost, size })}</p>

          {reached && !hasItems && !allowFreeOnlyOrder && (
            <p className="text-xs font-semibold text-[#8B2332] mt-2">{t('coins.needPurchase')}</p>
          )}
          {reached && (hasItems || allowFreeOnlyOrder) && !locked && (
            <label className="block mt-3">
              <span className="block text-xs font-bold text-[#4A0E1A] mb-1">{t('coins.claim', { size })}</span>
              <select value={rewardId} onChange={(e) => onPick(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#E6C587]/60 bg-white text-sm text-[#4A0E1A] outline-none focus:border-[#B8893A]">
                <option value="">{t('coins.none')}</option>
                {options.map((flavour) => (
                  <option key={flavour.id} value={flavour.id}>{nameOf(flavour)}</option>
                ))}
              </select>
            </label>
          )}
        </>
      )}

      {signedIn && hasItems && (
        <p className="text-[11px] font-semibold text-[#B8893A] mt-2">
          {short > 0.001
            ? t('coins.earnMin', { amount: short.toFixed(2), count: coinsPerOrder })
            : t('coins.earnLine', { count: coinsPerOrder })}
        </p>
      )}
    </div>
  );
}
