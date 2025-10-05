import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/useAuth";
import KpiTile from "@/components/dashboard/KpiTile";
import { FundFlowBarChart } from "@/components/dashboard/Charts";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function IADashboard() {
  const { role } = useAuth();
  const allowed = role === "ia"; // IA-only view

  const agencyName = useMemo(() => sessionStorage.getItem("pm-ajay-ia") || "IA/MH/101 — SC Corporation", []);

  const kpis = {
    fundsManaged: "₹180 Cr",
    ucsDue: 3,
    disbursedPct: 65,
    completionPct: 75,
  };

  const months = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];
  const fundFlow = months.map((m, i) => ({ month: m, central: 15 + i*1.5, state: 14 + Math.max(0, i*1.4-0.5), ia: 10 + Math.max(0, i*1.2-1) }));

  const [projectsFilter, setProjectsFilter] = useState<string>("All");

  const portfolio = [
    { id:"VDP-501", comp:"Adarsh Gram", value:"₹75 Lakh", status:"60% Complete", next:"Site Clearance", fund:"Tranche 1 Released" },
    { id:"HH-502", comp:"Hostel", value:"₹10 Cr", status:"75% Complete", next:"Roofing", fund:"Tranche 2 Awaiting Release" },
    { id:"GIA-110", comp:"GIA", value:"₹1 Cr", status:"45% Complete", next:"Training Batch 3", fund:"On Track" },
  ];

  const filtered = projectsFilter === "All" ? portfolio : portfolio.filter((p) => p.comp === projectsFilter);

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
          <p className="mt-2 text-slate-700">Only Implementing Agency (IA) users can access this dashboard.</p>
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
            <div className="text-xs uppercase tracking-wider text-slate-600">IA Dashboard: Project & Fiduciary Management</div>
            <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">IA Dashboard: {agencyName}</h1>
          </div>
          <a href="#uc-form" className="inline-flex items-center rounded-md bg-[hsl(var(--accent))] px-4 py-2 font-bold text-black shadow hover:brightness-95">File Digital Utilization Certificate (UC) Now</a>
        </div>

        {/* KPIs */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiTile label="Total Funds Managed (FY)" value={kpis.fundsManaged} />
          <KpiTile label="UCs Due to Centre (Critical)" value={`${kpis.ucsDue} UCs Overdue`} tone="alert" note="Non-submission risks severe CNA fund hold" />
          <KpiTile label="Funds Disbursed to EAs" value={`${kpis.disbursedPct}%`} />
          <KpiTile label="Overall Project Completion" value={`${kpis.completionPct}%`} tone={kpis.completionPct >= 75 ? "success" : "neutral"} />
        </div>

        {/* Alert panel */}
        <div className="mt-6 rounded-xl border bg-red-50 p-4 text-red-800">
          <div className="font-bold">Immediate Action Required</div>
          <p className="text-sm mt-1">Your pending <span className="font-semibold">UC-00521</span> is blocking <span className="font-semibold">₹50 Crores</span> in subsequent tranches due to CNA system constraints.</p>
        </div>

        {/* UC Tracking & History */}
        <div id="uc-form" className="mt-8 rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-semibold">UC Tracking & History</div>
            <button
              onClick={() => exportCsv(
                [["UC-00521","VDP-1200 (Adarsh Gram)","₹40 Cr","Pending State Approval",45,"Yes (₹50 Cr Blocked)"],["UC-00522","HH-502 (Hostel)","₹10 Cr","Approved & Cleared",5,"No"],["UC-00523","Multiple GIA Contracts","₹5 Cr","Required (Due Today)",0,"Pending Submission"]],
                ["UC ID","Project(s) Covered","Amount Certified","Status","Days Pending","CNA Hold Impact"],
                "IA_UC_tracking.csv"
              )}
              className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
            >Export to Sheets</button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="py-2 pr-4">UC ID</th>
                  <th className="py-2 pr-4">Project(s) Covered</th>
                  <th className="py-2 pr-4">Amount Certified</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Days Pending</th>
                  <th className="py-2 pr-4">CNA Hold Impact</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id:"UC-00521", proj:"VDP-1200 (Adarsh Gram)", amt:"₹40 Cr", status:"Pending State Approval", days:45, impact:"Yes (₹50 Cr Blocked)" },
                  { id:"UC-00522", proj:"HH-502 (Hostel)", amt:"₹10 Cr", status:"Approved & Cleared", days:5, impact:"No" },
                  { id:"UC-00523", proj:"Multiple GIA Contracts", amt:"₹5 Cr", status:"Required (Due Today)", days:0, impact:"Pending Submission" },
                ].map((r) => (
                  <tr key={r.id} className="border-t">
                    <td className="py-2 pr-4 font-semibold">{r.id}</td>
                    <td className="py-2 pr-4">{r.proj}</td>
                    <td className="py-2 pr-4">{r.amt}</td>
                    <td className="py-2 pr-4">{r.status}</td>
                    <td className="py-2 pr-4">{r.days}</td>
                    <td className="py-2 pr-4">{r.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* EA Performance Scoreboard */}
        <div className="mt-8 rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Executing Agencies — Performance Scoreboard</div>
            <button
              onClick={() => exportCsv(
                [["EA/MH/101-A","VDP-501 (Roads)","Adarsh Gram","55%","Milestone 3 Breach (35 Days)"],["EA/MH/101-C","HH-502 (Structure)","Hostel","90%","On Schedule"],["EA/MH/101-G","GIA (Training)","GIA","80%","Awaiting Final Report"]],
                ["Executing Agency (EA)","Linked Project ID","Component","EA Compliance Score","Milestone Status"],
                "IA_EA_scoreboard.csv"
              )}
              className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
            >Export to Sheets</button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="py-2 pr-4">Executing Agency (EA)</th>
                  <th className="py-2 pr-4">Linked Project ID</th>
                  <th className="py-2 pr-4">Component</th>
                  <th className="py-2 pr-4">EA Compliance Score</th>
                  <th className="py-2 pr-4">Milestone Status</th>
                  <th className="py-2 pr-4">Intervention</th>
                  <th className="py-2 pr-4">Drill Down</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { ea:"EA/MH/101-A", proj:"VDP-501", comp:"Adarsh Gram", score:55, status:"Milestone 3 Breach (35 Days)" },
                  { ea:"EA/MH/101-C", proj:"HH-502", comp:"Hostel", score:90, status:"On Schedule" },
                  { ea:"EA/MH/101-G", proj:"GIA-110", comp:"GIA", score:80, status:"Awaiting Final Report" },
                ].map((r) => (
                  <tr key={r.ea} className="border-t">
                    <td className="py-2 pr-4 font-semibold">{r.ea}</td>
                    <td className="py-2 pr-4">{r.proj}</td>
                    <td className="py-2 pr-4">{r.comp}</td>
                    <td className={`py-2 pr-4 font-bold ${r.score < 70 ? "text-red-600" : "text-[hsl(var(--success))]"}`}>{r.score}%</td>
                    <td className="py-2 pr-4">{r.status}</td>
                    <td className="py-2 pr-4"><button onClick={() => alert(`Targeted alert sent to ${r.ea}`)} className="rounded-md bg-[hsl(var(--accent))] text-black px-2 py-1 text-xs">Send Targeted Alert</button></td>
                    <td className="py-2 pr-4"><Link to={`/project/${r.proj}`} className="rounded-md border px-2 py-1 text-xs hover:bg-slate-50">Drill Down to Site</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Project Portfolio */}
        <div className="mt-8 rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Project Portfolio</div>
            <div className="flex items-center gap-2 text-sm">
              <label>Filter:</label>
              <select value={projectsFilter} onChange={(e) => setProjectsFilter(e.target.value)} className="rounded-md border px-2 py-1">
                <option>All</option>
                <option>Adarsh Gram</option>
                <option>Hostel</option>
                <option>GIA</option>
              </select>
              <button
                onClick={() => exportCsv(
                  filtered.map((p) => [p.id, p.comp, p.value, p.status, p.next, p.fund]),
                  ["Project ID","Component","Contract Value","Status","Next Milestone","Fund Release Status"],
                  "IA_portfolio.csv"
                )}
                className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
              >Export to Sheets</button>
            </div>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="py-2 pr-4">Project ID</th>
                  <th className="py-2 pr-4">Component</th>
                  <th className="py-2 pr-4">Contract Value</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Next Milestone</th>
                  <th className="py-2 pr-4">Fund Release Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="py-2 pr-4 font-semibold"><Link to={`/project/${p.id}`} className="text-[hsl(var(--accent))] underline">{p.id}</Link></td>
                    <td className="py-2 pr-4">{p.comp}</td>
                    <td className="py-2 pr-4">{p.value}</td>
                    <td className="py-2 pr-4">{p.status}</td>
                    <td className="py-2 pr-4">{p.next}</td>
                    <td className="py-2 pr-4">{p.fund}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reconciliation & Compliance */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FundFlowBarChart data={fundFlow} />
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">Financial Reconciliation</div>
            <div className="mt-2 text-sm text-slate-600">Central release vs IA disbursements to EAs.</div>
            <div className="mt-3 text-2xl font-extrabold text-amber-600">Internal Fund Stagnation: ₹15 Cr</div>
            <div className="mt-2 text-xs text-slate-600">Funds received from State but not yet disbursed to EAs.</div>
            <div className="mt-4 border-t pt-3">
              <div className="font-semibold">GIA Compliance</div>
              <ul className="mt-2 text-sm list-disc pl-5">
                <li>GIA-110 (Training Center): CCTV Feed Inactive — follow up required</li>
              </ul>
            </div>
            <div className="mt-4">
              <Link to="/project/HH-502" className="text-[hsl(var(--accent))] underline text-sm">Digital Evidence Review Queue →</Link>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
