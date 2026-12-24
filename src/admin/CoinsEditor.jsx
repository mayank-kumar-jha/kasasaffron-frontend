import React, { useCallback, useEffect, useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import CroquettaCoin from '../components/CroquettaCoin';
import {
  adminAdjustCoins,
  adminGetCoinCustomers,
  adminGetCoinSettings,
  adminSaveCoinSettings,
} from '../api/admin.service';

const card = 'bg-[#130004] border border-[#E6C587]/10 rounded-2xl p-6';
const label = 'block text-[#E6C587]/60 text-[10px] font-bold tracking-widest uppercase mb-2';
const input = 'w-full bg-[#0a0001] border border-[#E6C587]/20 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#E6C587]/60';
const button = 'bg-[#E6C587] text-[#140003] font-bold text-xs tracking-widest uppercase rounded-lg px-5 py-3 hover:bg-[#f0d49b] disabled:opacity-50 cursor-pointer';

const errorText = (err) => err?.response?.data?.message || err.message || 'Something went wrong';

function Switch({ checked, onChange, title, help }) {
  return (
    <label className="flex items-start justify-between gap-4 cursor-pointer">
      <span>
        <span className="block text-white text-sm font-bold">{title}</span>
        <span className="block text-white/50 text-xs mt-1">{help}</span>
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 w-5 h-5 accent-[#E6C587] shrink-0" />
    </label>
  );
}

export default function CoinsEditor() {
  const { flavours } = useAdmin();
  const [form, setForm] = useState(null);
  const [ready, setReady] = useState(true);
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [amounts, setAmounts] = useState({});
  const [message, setMessage] = useState({ text: '', ok: true });
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  const loadCustomers = useCallback(async () => {
    const res = await adminGetCoinCustomers();
    setCustomers(res.data);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await adminGetCoinSettings();
        setForm(res.data.settings);
        setReady(res.data.ready);
        await loadCustomers();
      } catch (err) {
        setLoadError(err?.response?.status === 404
          ? 'the server this site is connected to does not have coins yet. Deploy the updated backend first.'
          : errorText(err));
      }
    })();
  }, [loadCustomers]);

  const set = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const toggleFlavour = (id) => set('eligibleProductIds')(
    form.eligibleProductIds.includes(id)
      ? form.eligibleProductIds.filter((x) => x !== id)
      : [...form.eligibleProductIds, id],
  );

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: '', ok: true });
    try {
      await adminSaveCoinSettings({
        ...form,
        coinsPerOrder: Number(form.coinsPerOrder),
        coinsPerReward: Number(form.coinsPerReward),
        minOrderToEarn: Number(form.minOrderToEarn),
      });
      setMessage({ text: form.enabled ? 'Saved. Coins are live on the website.' : 'Saved. Coins are switched off.', ok: true });
    } catch (err) {
      setMessage({ text: errorText(err), ok: false });
    } finally {
      setSaving(false);
    }
  };

  const adjust = async (customer, sign) => {
    const coins = sign * Math.abs(parseInt(amounts[customer.id], 10) || 0);
    if (!coins) return;
    try {
      await adminAdjustCoins({ userId: customer.id, coins });
      setAmounts((prev) => ({ ...prev, [customer.id]: '' }));
      await loadCustomers();
      setMessage({ text: `${customer.name}: ${coins > 0 ? '+' : ''}${coins} coins`, ok: true });
    } catch (err) {
      setMessage({ text: errorText(err), ok: false });
    }
  };

  const shown = customers.filter((c) => `${c.name} ${c.email}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 md:p-8 min-h-screen bg-[#0a0001]">
      <div className="mb-8 flex items-center gap-3">
        <CroquettaCoin size={40} />
        <div>
          <p className="text-[#E6C587]/50 text-[10px] font-bold tracking-widest uppercase mb-1">Admin</p>
          <h1 className="text-2xl font-serif text-white" style={{ fontFamily: "'Cinzel', serif" }}>Croquetta Coins</h1>
        </div>
      </div>

      {loadError && <p className="text-red-400 text-sm">Could not load coin settings: {loadError}</p>}
      {!ready && (
        <p className="mb-6 max-w-2xl rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-200 text-sm p-4">
          The coin table is not in the database yet, so coins cannot be switched on. Run the file
          prisma/migrations/20261224000000_add_coin_transactions/migration.sql on the database once.
        </p>
      )}
      {message.text && (
        <p role="status" className={`mb-6 max-w-2xl rounded-xl border text-sm p-4 ${message.ok ? 'border-green-500/40 bg-green-500/10 text-green-300' : 'border-red-500/40 bg-red-500/10 text-red-300'}`}>
          {message.text}
        </p>
      )}

      {form && (
        <form onSubmit={save} className="max-w-2xl space-y-6">
          <div className={card}>
            <Switch checked={form.enabled} onChange={set('enabled')} title="Croquetta coins on" help="Off: customers see nothing about coins and nothing is earned or claimed." />
          </div>

          <div className={card}>
            <h2 className="text-white font-bold mb-4">Earning</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={label} htmlFor="coins-per-order">Coins per paid order</label>
                <input id="coins-per-order" type="number" min="1" step="1" required className={input} value={form.coinsPerOrder} onChange={(e) => set('coinsPerOrder')(e.target.value)} />
              </div>
              <div>
                <label className={label} htmlFor="coins-min-order">Minimum order in € (incl. IVA)</label>
                <input id="coins-min-order" type="number" min="0" step="0.01" required className={input} value={form.minOrderToEarn} onChange={(e) => set('minOrderToEarn')(e.target.value)} />
              </div>
            </div>
          </div>

          <div className={card}>
            <h2 className="text-white font-bold mb-4">Free pack</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className={label} htmlFor="coins-per-reward">Coins needed for a free pack</label>
                <input id="coins-per-reward" type="number" min="1" step="1" required className={input} value={form.coinsPerReward} onChange={(e) => set('coinsPerReward')(e.target.value)} />
              </div>
              <div>
                <label className={label} htmlFor="coins-size">Free pack size</label>
                <select id="coins-size" className={input} value={form.rewardSize} onChange={(e) => set('rewardSize')(e.target.value)}>
                  <option value="500g">500 g</option>
                  <option value="1kg">1 kg</option>
                </select>
              </div>
            </div>

            <span className={label}>Flavours customers can choose (none ticked = all of them)</span>
            <div className="grid sm:grid-cols-2 gap-2 mb-5">
              {flavours.filter((f) => typeof f.id === 'string').map((f) => (
                <label key={f.id} className="flex items-center gap-2 text-white/80 text-sm cursor-pointer">
                  <input type="checkbox" className="accent-[#E6C587]" checked={form.eligibleProductIds.includes(f.id)} onChange={() => toggleFlavour(f.id)} />
                  {f.name?.en || f.name?.es || f.spanishName}
                </label>
              ))}
            </div>

            <Switch checked={form.allowFreeOnlyOrder} onChange={set('allowFreeOnlyOrder')} title="Free pack without a purchase" help="On: a customer with enough coins can order only the free pack and pays nothing. Off: they must buy at least one pack with it." />
          </div>

          <button type="submit" disabled={saving} className={button}>{saving ? 'Saving…' : 'Save coin settings'}</button>
        </form>
      )}

      {form && (
        <div className={`${card} mt-8 max-w-4xl`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-white font-bold">Customer balances</h2>
            <input type="search" placeholder="Search name or email" className={`${input} max-w-xs`} value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-white/80">
              <thead className="text-[#E6C587]/60 text-[10px] uppercase tracking-widest">
                <tr><th className="py-2 pr-4">Customer</th><th className="py-2 pr-4">Balance</th><th className="py-2 pr-4">Earned</th><th className="py-2 pr-4">Used</th><th className="py-2">Add or remove</th></tr>
              </thead>
              <tbody>
                {shown.map((c) => (
                  <tr key={c.id} className="border-t border-[#E6C587]/10">
                    <td className="py-3 pr-4"><span className="block text-white">{c.name}</span><span className="block text-white/40 text-xs">{c.email}</span></td>
                    <td className="py-3 pr-4 font-bold text-[#E6C587]">{c.balance}</td>
                    <td className="py-3 pr-4">{c.earned}</td>
                    <td className="py-3 pr-4">{c.spent}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <input type="number" min="1" step="1" aria-label={`Coins for ${c.name}`} className={`${input} w-24`} value={amounts[c.id] || ''} onChange={(e) => setAmounts((prev) => ({ ...prev, [c.id]: e.target.value }))} />
                        <button type="button" onClick={() => adjust(c, 1)} className="px-3 rounded-lg border border-[#E6C587]/30 text-[#E6C587] cursor-pointer">Add</button>
                        <button type="button" onClick={() => adjust(c, -1)} className="px-3 rounded-lg border border-red-500/30 text-red-400 cursor-pointer">Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {shown.length === 0 && <p className="text-white/40 text-sm py-4">No customers to show.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
