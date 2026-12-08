"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import ActionForm from "@/components/ActionForm";
import CopyButton from "@/components/CopyButton";
import { submitSale } from "@/app/actions/earn";

type Coin = { id: number; name: string; address: string; rate: number };

export default function CoinSell({ coins }: { coins: Coin[] }) {
  const [sel, setSel] = useState<number | null>(coins[0]?.id ?? null);
  const [qty, setQty] = useState("");
  const coin = coins.find((c) => c.id === sel);
  const total = coin ? (Number(qty) || 0) * coin.rate : 0;

  if (coins.length === 0) {
    return <div className="card text-center text-slate-500">এখন কোনো কয়েন সেল চালু নেই।</div>;
  }

  return (
    <div className="card space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-extrabold text-slate-800">Sell Your Coins</h2>
        <p className="mt-1 text-sm text-slate-500">Sell coins that are activated by admin</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {coins.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSel(c.id)}
            className={`flex flex-col items-center gap-2 rounded-3xl border-2 p-4 transition ${
              sel === c.id ? "border-amber-400 bg-amber-50 shadow-lg shadow-amber-200/60" : "border-slate-200 bg-white"
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 text-2xl font-black text-white shadow-inner ring-4 ring-amber-200">
              ৳
            </span>
            <span className="text-sm font-extrabold text-slate-800">{c.name}</span>
            <span className="text-[11px] font-semibold text-slate-500">১ কয়েন = ৳{c.rate}</span>
          </button>
        ))}
      </div>

      {coin && (
        <div className="rounded-3xl border border-amber-300 bg-amber-50 p-4">
          <p className="flex items-center gap-2 text-sm font-bold text-amber-700">
            <AlertCircle size={18} /> Coin sending address:
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <CopyButton
              text={coin.address}
              className="rounded-full border border-amber-200 bg-white px-4 py-2 text-lg font-extrabold text-amber-800"
            />
            <span className="text-sm text-slate-500">(Click to copy)</span>
          </div>
        </div>
      )}

      <ActionForm action={submitSale.bind(null, "coins")} submitLabel="কয়েন বিক্রির রিকোয়েস্ট পাঠান">
        <input type="hidden" name="coinId" value={sel ?? ""} />
        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">কয়েনের পরিমাণ</label>
          <input
            name="quantity"
            type="number"
            step="any"
            min="0"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className="input"
            placeholder="যেমন: 100"
          />
          {total > 0 && <p className="mt-1 text-xs font-bold text-emerald-700">আনুমানিক পাবেন: ৳{total.toFixed(2)}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">Transfer ID / প্রুফ</label>
          <input name="proof" className="input" placeholder="ট্রান্সফার আইডি বা বিস্তারিত লিখুন" />
        </div>
      </ActionForm>
    </div>
  );
}
