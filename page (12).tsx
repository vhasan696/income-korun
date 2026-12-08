import { desc, eq, and } from "drizzle-orm";
import PageTitle from "@/components/PageTitle";
import { db } from "@/db";
import { jobLogs, jobs } from "@/db/schema";
import { requireUser } from "@/lib/auth";
import { fmtDate, taka } from "@/lib/format";

export default async function MyJobPage() {
  const user = await requireUser();
  const rows = await db
    .select({ id: jobLogs.id, title: jobs.title, kind: jobs.kind, reward: jobLogs.reward, doneAt: jobLogs.doneAt })
    .from(jobLogs)
    .innerJoin(jobs, eq(jobs.id, jobLogs.jobId))
    .where(and(eq(jobLogs.userId, user.id), eq(jobLogs.status, "done")))
    .orderBy(desc(jobLogs.doneAt))
    .limit(100);
  const total = rows.reduce((a, r) => a + r.reward, 0);

  return (
    <div className="space-y-3">
      <PageTitle title="💼 My Job" sub="আপনার সম্পন্ন করা কাজের তালিকা" />
      <div className="card grid grid-cols-2 gap-2 text-center">
        <div>
          <p className="text-xs font-bold text-slate-500">মোট কাজ</p>
          <p className="text-2xl font-extrabold text-indigo-700">{rows.length}</p>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-500">মোট আয়</p>
          <p className="text-2xl font-extrabold text-emerald-700">{taka(total)}</p>
        </div>
      </div>
      {rows.length === 0 && <div className="card text-center text-slate-500">এখনো কোনো কাজ সম্পন্ন করেননি</div>}
      {rows.map((r) => (
        <div key={r.id} className="card flex items-center justify-between !p-3">
          <div>
            <p className="font-extrabold text-slate-800">{r.title}</p>
            <p className="text-xs text-slate-500">
              {r.kind === "premium" ? "Premium" : "Visiting"} • {fmtDate(r.doneAt)}
            </p>
          </div>
          <span className="font-extrabold text-emerald-700">+{taka(r.reward)}</span>
        </div>
      ))}
    </div>
  );
}
