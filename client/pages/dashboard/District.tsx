import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/useAuth";
import KpiTile from "@/components/dashboard/KpiTile";
import { FundFlowBarChart } from "@/components/dashboard/Charts";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function DistrictDashboard() {
  const { role } = useAuth();
  const allowed = role === "district" || role === "mosje";
  const districtName = useMemo(() => sessionStorage.getItem("pm-ajay-district") || "Nagpur", []);

  const kpis = { declared: 28, vdpPending: 7, eas: 45, siteIssues: 15 };

  const months = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];
  const fundFlow = months.map((m, i) => ({ month: m, central: 12 + i*1.2, state: 9 + Math.max(0, i*1.1-1), ia: 6 + Math.max(0, i*1.0-2) }));

  const [commHistory, setCommHistory] = useState<Array<{date:string, target:string, action:string}>>([
    { date: "2025-09-15", target: "EA/MH/101-A", action: "Warning for delayed evidence submission" },
    { date: "2025-09-23", target: "IA/MH/101", action: "Reminder: UC documents pending" },
    { date: "2025-10-01", target: "EA/MH/101-C", action: "Notice: Site verification required" },
  ]);

  const addHistory = (target: string, action: string) => {
    const d = new Date();
    const date = d.toISOString().slice(0,10);
    setCommHistory((h) => [{ date, target, action }, ...h].slice(0,25));
  };

  const exportCsv = (rows: any[], header: string[], name: string) => {
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
  };

  if (!allowed) {
    return (
      <AppLayout>
        <section className="container py-10">
          <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">Access restricted</h1>
          <p className="mt-2 text-slate-700">Only District/DL-PACC Officers (and MoSJE) can access this dashboard.</p>
        </section>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <section className="container py-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-600">PM-AJAY District Execution Dashboard</div>
            <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">District Accountability Dashboard: {districtName}</h1>
          </div>
          <a href="#vdp-queue" className="inline-flex items-center rounded-md bg-[hsl(var(--accent))] px-4 py-2 font-bold text-black shadow hover:brightness-95">Review Pending VDP Approvals</a>
        </div>

        {/* KPIs */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiTile label="Adarsh Villages Declared (FY)" value={`${kpis.declared} Villages`} />
          <KpiTile label="VDPs Pending DL-PACC Approval" value={`${kpis.vdpPending} Plans (Critical)`} tone="alert" />
          <KpiTile label="Executing Agencies Registered" value={`${kpis.eas} EAs`} />
          <KpiTile label="Projects Flagged: Site Implementation Issues" value={`${kpis.siteIssues} Projects`} tone="alert" />
        </div>

        {/* Fund Flow */}
        <div className="mt-6">
          <FundFlowBarChart data={fundFlow} />
        </div>

        {/* Workflows */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div id="vdp-queue" className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold">VDP Approval Queue (DL-PACC)</div>
              <button
                onClick={() => exportCsv(
                  [["VDP-501","Bhim Nagar","Adarsh Gram","75.0","IA/MH/101",15],["VDP-502","Ambedkar Palli","Hostel","150.0","IA/MH/102",5]],
                  ["VDP ID","Village Name","Component","Budget (Lakhs)","Submitted By (IA)","Days Pending"],
                  "VDP_approval_queue.csv"
                )}
                className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
              >Export to Sheets</button>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">VDP ID</th>
                    <th className="py-2 pr-4">Village Name</th>
                    <th className="py-2 pr-4">Component</th>
                    <th className="py-2 pr-4">Budget (Lakhs)</th>
                    <th className="py-2 pr-4">Submitted By (IA)</th>
                    <th className="py-2 pr-4">Days Pending</th>
                    <th className="py-2 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id:"VDP-501", village:"Bhim Nagar", comp:"Adarsh Gram", budget:"75.0", ia:"IA/MH/101", days:15 },
                    { id:"VDP-502", village:"Ambedkar Palli", comp:"Hostel", budget:"150.0", ia:"IA/MH/102", days:5 },
                  ].map((r) => (
                    <tr key={r.id} className="border-t">
                      <td className="py-2 pr-4 font-semibold"><Link to={`/project/${r.id}`} className="text-[hsl(var(--accent))] underline">{r.id}</Link></td>
                      <td className="py-2 pr-4">{r.village}</td>
                      <td className="py-2 pr-4">{r.comp}</td>
                      <td className="py-2 pr-4">{r.budget}</td>
                      <td className="py-2 pr-4">{r.ia}</td>
                      <td className="py-2 pr-4">{r.days}</td>
                      <td className="py-2 pr-4 space-x-2">
                        <button onClick={() => addHistory(r.id, "VDP approved by DL-PACC")} className="rounded-md bg-green-600 text-white px-2 py-1 text-xs">Approve</button>
                        <button onClick={() => addHistory(r.id, "VDP sent back for revision") } className="rounded-md bg-amber-500 text-black px-2 py-1 text-xs">Send Back</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold">Digital Evidence Verification Queue</div>
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm">Pending Milestone Verifications: <span className="font-bold">18</span></div>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">Project ID</th>
                    <th className="py-2 pr-4">EA</th>
                    <th className="py-2 pr-4">Milestone</th>
                    <th className="py-2 pr-4">Submitted</th>
                    <th className="py-2 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id:"VDP-501", ea:"EA/MH/101-A", ms:"M2", date:"2025-10-02" },
                    { id:"VDP-502", ea:"EA/MH/101-C", ms:"M1", date:"2025-10-03" },
                  ].map((r) => (
                    <tr key={r.id} className="border-t">
                      <td className="py-2 pr-4"><Link to={`/project/${r.id}`} className="text-[hsl(var(--accent))] underline">{r.id}</Link></td>
                      <td className="py-2 pr-4">{r.ea}</td>
                      <td className="py-2 pr-4">{r.ms}</td>
                      <td className="py-2 pr-4">{r.date}</td>
                      <td className="py-2 pr-4 space-x-2">
                        <button onClick={() => addHistory(r.ea, `Verification approved for ${r.id}`)} className="rounded-md bg-green-600 text-white px-2 py-1 text-xs">Verify</button>
                        <button onClick={() => addHistory(r.ea, `Urgent alert sent for ${r.id}`)} className="rounded-md bg-red-600 text-white px-2 py-1 text-xs">Send Alert</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* EA Performance & Local Friction */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold">EA Performance Scoreboard — {districtName}</div>
              <button
                onClick={() => exportCsv(
                  [["EA/MH/101-A",2,"VDP-501 (Roads)","55%",35],["EA/MH/101-C",3,"VDP-502 (Structure)","90%",5]],
                  ["Executing Agency (EA)","Linked Projects","Project ID","Compliance Score","Days Delay (Avg)"],
                  "EA_scoreboard.csv"
                )}
                className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
              >Export to Sheets</button>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">Executing Agency (EA)</th>
                    <th className="py-2 pr-4">Linked Projects</th>
                    <th className="py-2 pr-4">Project ID</th>
                    <th className="py-2 pr-4">Compliance Score</th>
                    <th className="py-2 pr-4">Days Delay (Avg)</th>
                    <th className="py-2 pr-4">Intervention</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { ea:"EA/MH/101-A", linked:2, project:"VDP-501 (Roads)", score:55, delay:35 },
                    { ea:"EA/MH/101-C", linked:3, project:"VDP-502 (Structure)", score:90, delay:5 },
                  ].map((r) => (
                    <tr key={r.ea} className="border-t">
                      <td className="py-2 pr-4 font-semibold">{r.ea}</td>
                      <td className="py-2 pr-4">{r.linked}</td>
                      <td className="py-2 pr-4"><Link to={`/project/${r.project.split(" ")[0]}`} className="text-[hsl(var(--accent))] underline">{r.project}</Link></td>
                      <td className={`py-2 pr-4 font-bold ${r.score < 70 ? "text-red-600" : "text-[hsl(var(--success))]"}`}>{r.score}%</td>
                      <td className="py-2 pr-4">{r.delay}</td>
                      <td className="py-2 pr-4"><button onClick={() => addHistory(r.ea, "Warning issued for low compliance") } className="rounded-md bg-[hsl(var(--accent))] text-black px-2 py-1 text-xs">Send Warning</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-sm"><span className="font-semibold">Local Discretion/Political Friction:</span> 5 Projects require intervention.</div>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="font-semibold">Communication History (Last 30 Days)</div>
              <ul className="mt-3 space-y-2 text-sm">
                {commHistory.map((c, i) => (
                  <li key={i} className="flex items-center justify-between border-b py-1">
                    <span>{c.date}</span>
                    <span className="font-semibold">{c.target}</span>
                    <span className="text-slate-600">{c.action}</span>
                  </li>
                ))}
              </ul>
            </div>
            <BestPractices onSubmit={(t) => addHistory("Best Practice", t)} />
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

function BestPractices({ onSubmit }: { onSubmit: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="font-semibold">Local Best Practice Sharing</div>
      <p className="mt-2 text-sm text-slate-600">Share successful VDP strategies and solutions to common site challenges.</p>
      <div className="mt-3 flex items-center gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g., Cluster procurement for faster tenders" className="flex-1 rounded-md border px-3 py-2" />
        <button onClick={() => { if(text.trim()){ onSubmit(text.trim()); setText(""); } }} className="rounded-md bg-[hsl(var(--accent))] px-3 py-2 text-sm font-bold text-black">Publish</button>
      </div>
    </div>
  );
}
