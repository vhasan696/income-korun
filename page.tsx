import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { asc, eq, sql } from "drizzle-orm";
import {
  Banknote,
  CheckCircle2,
  Coins,
  Gem,
  Gift,
  Headset,
  Send,
  ShieldCheck,
  Users,
  UserPlus,
  Wallet,
  Briefcase,
} from "lucide-react";
import { db } from "@/db";
import { plans, users, withdrawals } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { PLAN_COLORS } from "@/lib/plan-colors";
import { getSettings } from "@/lib/settings";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");
  const s = await getSettings();

  const [[uc], [wd], planList] = await Promise.all([
    db.select({ c: sql<number>`count(*)::int` }).from(users).where(eq(users.isAdmin, false)),
    db
      .select({ s: sql<number>`coalesce(sum(${withdrawals.amount}),0)::float` })
      .from(withdrawals)
      .where(eq(withdrawals.status, "approved")),
    db.select().from(plans).where(eq(plans.active, true)).orderBy(asc(plans.sort), asc(plans.id)).limit(6),
  ]);

  const ways = [
    { icon: Gem, t: "VIP প্যাকেজ", d: "একবার কিনুন, প্রতিদিন অটো ইনকাম", g: "from-violet-500 to-indigo-600" },
    { icon: Briefcase, t: "জব ও টাস্ক", d: "লিংক ভিজিট করে সহজ আয়", g: "from-teal-500 to-cyan-600" },
    { icon: Coins, t: "ID ও Coin সেল", d: "Gmail, Facebook, Instagram, Coin বিক্রি", g: "from-amber-500 to-orange-600" },
    { icon: Users, t: "রেফার কমিশন", d: `২ লেভেল পর্যন্ত কমিশন + ৳${s.referral_bonus} বোনাস`, g: "from-pink-500 to-rose-600" },
    { icon: Gift, t: "ডেইলি বোনাস", d: "প্রতিদিন চেক-ইন, প্রোমো কোড", g: "from-fuchsia-500 to-purple-600" },
    { icon: Banknote, t: "সহজ উইথড্র", d: "bKash, Nagad, Rocket-এ পেমেন্ট", g: "from-emerald-500 to-green-600" },
  ];
  const steps = [
    { icon: UserPlus, t: "রেজিস্টার করুন", d: "মোবাইল নম্বর দিয়ে ফ্রি অ্যাকাউন্ট খুলুন" },
    { icon: Wallet, t: "প্যাকেজ কিনুন", d: "ডিপোজিট করে পছন্দের VIP প্ল্যান নিন" },
    { icon: Banknote, t: "আয় ও উইথড্র", d: "প্রতিদিন আয় ব্যালেন্সে, চাইলেই উইথড্র" },
  ];
  const faqs = [
    ["কিভাবে আয় শুরু করবো?", "ফ্রি রেজিস্টার করে জব করুন অথবা VIP প্যাকেজ কিনুন। প্যাকেজের ডেইলি ইনকাম প্রতি ২৪ ঘণ্টা পর অটো ব্যালেন্সে যোগ হয়।"],
    ["ডিপোজিট কিভাবে করবো?", "bKash/Nagad/Rocket-এ Send Money করে Transaction ID দিন। পেমেন্ট যাচাই হলে ব্যালেন্সে অটো যোগ হয়।"],
    ["সর্বনিম্ন উইথড্র কত?", `সর্বনিম্ন ৳${s.min_withdraw}। রিকোয়েস্ট করার পর যাচাই শেষে আপনার নম্বরে পেমেন্ট পাঠানো হয়।`],
    ["রেফার করলে কত পাবো?", `প্রতিটি সফল রেফারে ৳${s.referral_bonus} বোনাস এবং রেফার করা ব্যক্তির প্রতিটি প্যাকেজ কেনায় ${s.referral_percent}% কমিশন।`],
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-white/40 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/images/logo.png" alt="logo" width={40} height={40} className="h-10 w-10 rounded-xl" />
            <span className="font-extrabold uppercase tracking-wide text-slate-800">{s.site_name}</span>
          </Link>
          <div className="flex gap-2">
            <Link href="/login" className="rounded-xl px-4 py-2 text-sm font-bold text-indigo-700">
              লগইন
            </Link>
            <Link href="/register" className="btn btn-sm !rounded-xl !px-4 !py-2">
              রেজিস্টার
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="brand-gradient relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-bold backdrop-blur">
              <ShieldCheck size={14} /> ১০০% নিরাপদ ও স্বচ্ছ লেনদেন
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              ঘরে বসেই আয় করুন,
              <br />
              <span className="text-amber-300">স্বপ্ন পূরণ করুন</span>
            </h1>
            <p className="mt-4 text-white/85">
              VIP প্যাকেজে প্রতিদিন অটো ইনকাম, জব, ID সেল, রেফার কমিশন — সব এক জায়গায়। যেমন ৳300 প্যাকেজে প্রতিদিন ৳30 করে ৩০ দিন।
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link href="/register" className="rounded-2xl bg-white px-8 py-3.5 text-center font-extrabold text-indigo-700 shadow-xl">
                এখনই শুরু করুন →
              </Link>
              <Link href="/login" className="rounded-2xl border border-white/50 bg-white/15 px-8 py-3.5 text-center font-extrabold backdrop-blur">
                লগইন
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border-4 border-white/30 shadow-2xl">
            <Image src="/images/banner.jpg" alt="banner" width={900} height={500} className="h-auto w-full" priority />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-4 pb-16">
        {/* Stats */}
        <section className="-mt-8 grid grid-cols-3 gap-3">
          {[
            [uc.c.toLocaleString("en-US"), "মোট মেম্বার"],
            [`৳${Math.round(wd.s).toLocaleString("en-US")}`, "মোট পেমেন্ট দেওয়া"],
            ["24/7", "সাপোর্ট"],
          ].map(([v, l]) => (
            <div key={l} className="card relative text-center !p-4">
              <p className="text-xl font-extrabold text-indigo-700 md:text-3xl">{v}</p>
              <p className="text-[11px] font-bold text-slate-500 md:text-sm">{l}</p>
            </div>
          ))}
        </section>

        {/* Ways to earn */}
        <section>
          <h2 className="text-center text-2xl font-extrabold text-slate-800">আয়ের ৬টি সহজ উপায়</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
            {ways.map((w) => (
              <div key={w.t} className="card !p-4">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${w.g}`}>
                  <w.icon size={22} />
                </span>
                <p className="mt-3 font-extrabold text-slate-800">{w.t}</p>
                <p className="mt-1 text-xs text-slate-500">{w.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Plans */}
        {planList.length > 0 && (
          <section>
            <h2 className="text-center text-2xl font-extrabold text-slate-800">💎 VIP প্যাকেজ</h2>
            <p className="mt-1 text-center text-sm text-slate-500">যত বড় প্যাকেজ, তত বেশি ডেইলি ইনকাম</p>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              {planList.map((p) => {
                const c = PLAN_COLORS[p.color] ?? PLAN_COLORS.indigo;
                return (
                  <div key={p.id} className={`overflow-hidden rounded-3xl border bg-white shadow-lg ${c.ring}`}>
                    <div className={`bg-gradient-to-br ${c.head} p-4 text-white`}>
                      <p className="text-xs font-bold tracking-widest text-white/80">{p.name.toUpperCase()}</p>
                      <p className="text-3xl font-extrabold">৳{p.price}</p>
                    </div>
                    <div className="space-y-1 p-4 text-sm text-slate-600">
                      <p className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-emerald-500" /> প্রতিদিন <b>৳{p.dailyIncome}</b></p>
                      <p className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-emerald-500" /> {p.durationDays} দিন</p>
                      <p className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-emerald-500" /> মোট <b>৳{p.dailyIncome * p.durationDays}</b></p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 text-center">
              <Link href="/register" className="btn px-8">
                প্যাকেজ কিনতে রেজিস্টার করুন
              </Link>
            </div>
          </section>
        )}

        {/* Steps */}
        <section>
          <h2 className="text-center text-2xl font-extrabold text-slate-800">কিভাবে শুরু করবেন?</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {steps.map((st, i) => (
              <div key={st.t} className="card flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-indigo-600 text-white">
                  <st.icon size={26} />
                </span>
                <div>
                  <p className="text-xs font-bold text-indigo-500">ধাপ {i + 1}</p>
                  <p className="font-extrabold text-slate-800">{st.t}</p>
                  <p className="text-xs text-slate-500">{st.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-center text-2xl font-extrabold text-slate-800">সাধারণ প্রশ্নোত্তর</h2>
          <div className="mx-auto mt-6 max-w-2xl space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="card group !p-4">
                <summary className="cursor-pointer list-none font-extrabold text-slate-800">❓ {q}</summary>
                <p className="mt-2 text-sm text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="brand-gradient rounded-[2rem] p-8 text-center text-white shadow-xl">
          <h2 className="text-2xl font-extrabold">আজই আয় শুরু করুন!</h2>
          <p className="mt-1 text-sm text-white/85">রেজিস্ট্রেশন সম্পূর্ণ ফ্রি</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className="rounded-2xl bg-white px-8 py-3 font-extrabold text-indigo-700">
              ফ্রি রেজিস্টার
            </Link>
            <a href={s.telegram_official} target="_blank" rel="noreferrer" className="btn btn-tg">
              <Send size={18} /> Telegram চ্যানেল
            </a>
          </div>
        </section>

        <footer className="text-center text-xs text-slate-500">
          <p className="flex items-center justify-center gap-1">
            <Headset size={14} /> সাপোর্ট:{" "}
            <a href={s.telegram_support} target="_blank" rel="noreferrer" className="font-bold text-indigo-600">
              Telegram
            </a>
          </p>
          <p className="mt-1">© {new Date().getFullYear()} {s.site_name}. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
