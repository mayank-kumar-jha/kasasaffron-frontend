import { useCallback, useEffect, useState } from 'react';
import api from '../api/client';
import { getCurrentUserLocal } from '../api/auth.service';

export const COINS_CHANGED = 'coinsChange';

/**
 * Coin rules and the signed-in customer's balance. Stays "disabled" if the server
 * has coins switched off or can't be reached, so nothing coin-related is shown.
 */
export function useCoins() {
  const [config, setConfig] = useState(null);
  const [balance, setBalance] = useState(0);

  const refresh = useCallback(async () => {
    try {
      const { data } = await api.get(`/coins/config?t=${Date.now()}`);
      setConfig(data.data);
      if (data.data.enabled && getCurrentUserLocal()) {
        const mine = await api.get(`/coins/me?t=${Date.now()}`);
        setBalance(mine.data.data.balance);
      } else {
        setBalance(0);
      }
    } catch {
      setConfig(null);
    }
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener('userStateChange', refresh);
    window.addEventListener(COINS_CHANGED, refresh);
    return () => {
      window.removeEventListener('userStateChange', refresh);
      window.removeEventListener(COINS_CHANGED, refresh);
    };
  }, [refresh]);

  return { enabled: Boolean(config?.enabled), config, balance };
}
