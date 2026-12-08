import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { deposits, submissions, users, withdrawals } from "@/db/schema";
import { taka } from "@/lib/format";

export default async function AdminHome() {
  const [[u], [bal], [sub], [wd], [dp], [vip]] = await Promise.all([
    db.select({ c: sql<number>`count(*)::int` }).from(users),
    db.select({ s: sql<number>`coalesce(sum(${users.balance}),0)::float` }).from(users),
    db.select({ c: sql<number>`count(*)::int` }).from(submissions).where(eq(submissions.status, "pending")),
    db.select({ c: sql<number>`count(*)::int`, s: sql<number>`coalesce(sum(${withdrawals.amount}),0)::float` }).from(withdrawals).where(eq(withdrawals.status, "pending")),
    db.select({ c: sql<number>`count(*)::int`, s: sql<number>`coalesce(sum(${deposits.amount}),0)::float` }).from(deposits).where(eq(deposits.status, "pending")),
    db.select({ c: sql<number>`count(*)::int` }).from(users).where(sql`${users.planExpiresAt} > now()`),
  ]);

  const cards = [
    ["মোট ইউজার", u.c, "bg-indigo-600"],
    ["VIP ইউজার", vip.c, "bg-violet-600"],
    ["ইউজারদের মোট ব্যালেন্স", taka(bal.s), "bg-emerald-600"],
    ["পেন্ডিং সেল রিকোয়েস্ট", sub.c, "bg-amber-500"],
    ["পেন্ডিং উইথড্র", `${wd.c} • ${taka(wd.s)}`, "bg-rose-600"],
    ["পেন্ডিং ডিপোজিট", `${dp.c} • ${taka(dp.s)}`, "bg-sky-600"],
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {cards.map(([l, v, c]) => (
          <div key={String(l)} className={`rounded-2xl p-4 text-white shadow ${c}`}>
            <p className="text-xs font-bold text-white/80">{l}</p>
            <p className="mt-1 text-xl font-extrabold">{v}</p>
          </div>
        ))}
      </div>
      <div className="card text-sm text-slate-600">
        <p className="font-extrabold text-slate-800">দ্রুত শুরু</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            <b>সেটিংস / লিংক</b> ট্যাবে গিয়ে Telegram লিংক, bKash/Nagad নম্বর, রেট ও অ্যানাউন্সমেন্ট সেট করুন।
          </li>
          <li>
            <b>কয়েন</b> ট্যাবে কয়েনের নাম, অ্যাড্রেস ও রেট দিন।
          </li>
          <li>
            <b>জব</b> ট্যাবে ভিজিটিং/প্রিমিয়াম জব যোগ করুন।
          </li>
          <li>ডিফল্ট অ্যাডমিন: ইউজারনেম <b>admin</b>, পাসওয়ার্ড <b>admin123</b> — লগইনের পর প্রোফাইল থেকে পাসওয়ার্ড বদলে নিন।</li>
        </ul>
      </div>
    </div>
  );
}
