import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/useAuth";
import KpiTile from "@/components/dashboard/KpiTile";
import { FundFlowBarChart, IACapacityTrend } from "@/components/dashboard/Charts";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

function StateEmblem() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="h-10 w-10">
      <rect x="2" y="2" width="60" height="60" rx="10" fill="hsl(var(--primary))" />
      <circle cx="32" cy="32" r="18" fill="white" />
      <path d="M32 18l6 12 12 2-9 8 2 12-11-6-11 6 2-12-9-8 12-2z" fill="hsl(var(--accent))" />
    </svg>
  );
}

export default function StateDashboard() {
  const { role } = useAuth();
  const allowed = role === "state" || role === "mosje";

  const stateName = useMemo(() => sessionStorage.getItem("pm-ajay-state") || "Maharashtra", []);

  const kpis = {
    utilization: 65,
    agencies: 254,
    onHold: 45,
    ucsPending: 12,
  };

  const months = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];
  const fundFlow = months.map((m, i) => ({
    month: m,
    central: 120 + i * 10,
    state: 90 + Math.max(0, i * 9 - 8),
    ia: 60 + Math.max(0, i * 8 - 14),
  }));

  const iaTrend = months.map((m, i) => ({ month: m, "SC Corp.": Math.max(5, 18 - i), "Housing Dev.": Math.max(6, 20 - i*0.8), "Edu Infra": Math.max(4, 16 - i*0.6) }));

  const districtPerf = [
    { name: "Mumbai", ag: "green", gia: "amber", hostel: "red" },
    { name: "Pune", ag: "green", gia: "green", hostel: "amber" },
    { name: "Nagpur", ag: "amber", gia: "red", hostel: "amber" },
    { name: "Nashik", ag: "green", gia: "amber", hostel: "green" },
    { name: "Aurangabad", ag: "red", gia: "amber", hostel: "red" },
    { name: "Thane", ag: "green", gia: "green", hostel: "green" },
  ];

  const toneBox = (tone: "green" | "amber" | "red") => cn("h-2 w-2 rounded-sm", tone === "green" && "bg-green-600", tone === "amber" && "bg-amber-500", tone === "red" && "bg-red-600");

  const exportCsv = (rows: any[], header: string[], name: string) => {
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!allowed) {
    return (
      <AppLayout>
        <section className="container py-10">
          <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">Access restricted</h1>
          <p className="mt-2 text-slate-700">Only State/UT Officers (and MoSJE) can access this dashboard.</p>
        </section>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <section className="container py-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <StateEmblem />
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-600">PM-AJAY Oversight & Execution Dashboard</div>
              <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">{stateName} PM-AJAY Oversight Dashboard</h1>
            </div>
          </div>
          <a href="#approvals" className="inline-flex items-center rounded-md bg-[hsl(var(--accent))] px-4 py-2 font-bold text-black shadow hover:brightness-95">Review Pending State Approvals (VDPs & Tenders)</a>
        </div>

        {/* KPIs */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiTile label="State Utilization Rate" value={`${kpis.utilization}%`} tone={kpis.utilization < 70 ? "alert" : "neutral"} />
          <KpiTile label="Total Agencies Managed" value={`${kpis.agencies}`} />
          <KpiTile label="Projects on Hold (State Awaiting)" value={`${kpis.onHold} Projects`} tone={kpis.onHold > 0 ? "alert" : "neutral"} />
          <KpiTile label="UCs Awaiting State Financial Clearance" value={`${kpis.ucsPending} UCs (Critical)`} tone="alert" />
        </div>

        {/* Fund Flow + Constraint */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FundFlowBarChart data={fundFlow} />
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold mb-2">Financial Constraints</div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between"><span>State-specific CNA Hold</span><span className="font-extrabold text-red-600">₹110 Cr</span></li>
              <li className="flex items-center justify-between"><span>M&E Budget Utilization</span><span className="rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-xs font-bold">45%</span></li>
            </ul>
            <button onClick={() => alert("Targeted Intervention notice sent to concerned IA/District.")} className="mt-4 w-full rounded-md bg-[hsl(var(--accent))] px-3 py-2 text-sm font-bold text-black">Initiate Targeted Intervention</button>
          </div>
        </div>

        {/* Execution Oversight */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold">Project Status by Component — District Map</div>
              <div className="text-xs text-slate-600">Green: Compliant • Red: High Breach</div>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">District</th>
                    <th className="py-2 pr-4">Adarsh Gram</th>
                    <th className="py-2 pr-4">GIA</th>
                    <th className="py-2 pr-4">Hostel</th>
                  </tr>
                </thead>
                <tbody>
                  {districtPerf.map((d) => (
                    <tr key={d.name} className="border-t">
                      <td className="py-2 pr-4 font-semibold">{d.name}</td>
                      <td className="py-2 pr-4"><span className={toneBox(d.ag)}></span></td>
                      <td className="py-2 pr-4"><span className={toneBox(d.gia)}></span></td>
                      <td className="py-2 pr-4"><span className={toneBox(d.hostel)}></span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-sm"><span className="font-semibold">Projects Flagged for Uneven Access:</span> 15 Projects</div>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">Filtered Agency Repository — {stateName}</div>
            <div className="mt-3 text-xs text-slate-600">Pre-filtered to IAs/EAs in your State. Click to drill down to failing EAs.</div>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">Agency</th>
                    <th className="py-2 pr-4">Type</th>
                    <th className="py-2 pr-4">Project</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name:"IA/MH/101 (SC Corp.)", type:"IA", project:"VDP-150", status:"UC Pending", failingEA:"EA/MH/089-A" },
                    { name:"EA/MH/089-A", type:"EA", project:"VDP-150 (Drainage)", status:"Milestone 2 Breach (62 Days)", failingEA:"EA/MH/089-A" },
                    { name:"GIA/MH/044", type:"GIA", project:"Digital Surveillance", status:"CCTV Feed Inactive", failingEA:"—" },
                  ].map((r) => (
                    <tr key={r.name} className="border-t">
                      <td className="py-2 pr-4 font-semibold">{r.name}</td>
                      <td className="py-2 pr-4">{r.type}</td>
                      <td className="py-2 pr-4">{r.project}</td>
                      <td className="py-2 pr-4">{r.status}</td>
                      <td className="py-2 pr-4"><button onClick={() => alert(`Drill down to details for ${r.failingEA || r.name}`)} className="rounded-md border px-2 py-1 text-xs hover:bg-slate-50">Drill Down</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Approval Workflows */}
        <div id="approvals" className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold">UC Approval Queue (State Financial Clearance)</div>
              <button
                onClick={() => exportCsv(
                  [["UC-00521","IA/MH/101 (SC Corp.)","₹40 Cr","Pending State Approval",45],["UC-00522","IA/MH/102 (Housing Dev.)","₹10 Cr","Submitted",5]],
                  ["UC ID","Implementing Agency (IA)","Amount","Status","Days Pending"],
                  "UC_approval_queue.csv"
                )}
                className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
              >Export to Sheets</button>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">UC ID</th>
                    <th className="py-2 pr-4">Implementing Agency (IA)</th>
                    <th className="py-2 pr-4">Amount Certified</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Days Pending</th>
                    <th className="py-2 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id:"UC-00521", ia:"IA/MH/101 (SC Corp.)", amt:"₹40 Cr", status:"Pending State Approval", days:45 },
                    { id:"UC-00522", ia:"IA/MH/102 (Housing Dev.)", amt:"₹10 Cr", status:"Submitted", days:5 },
                  ].map((r) => (
                    <tr key={r.id} className="border-t">
                      <td className="py-2 pr-4 font-semibold">{r.id}</td>
                      <td className="py-2 pr-4">{r.ia}</td>
                      <td className="py-2 pr-4">{r.amt}</td>
                      <td className="py-2 pr-4">{r.status}</td>
                      <td className="py-2 pr-4">{r.days}</td>
                      <td className="py-2 pr-4 space-x-2">
                        <button onClick={() => alert(`UC ${r.id} approved`)} className="rounded-md bg-green-600 text-white px-2 py-1 text-xs">Approve</button>
                        <button onClick={() => alert(`UC ${r.id} rejected`)} className="rounded-md bg-red-600 text-white px-2 py-1 text-xs">Reject</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold">VDP/Tender Approval Queue (Execution Clearance)</div>
              <button
                onClick={() => exportCsv(
                  [["VDP-150","Adarsh Gram","Nagpur","₹1.5","Pending State Vetting"],["Tender-003","Hostel","Pune","₹10.0","Pending Tender Committee"]],
                  ["Plan ID","Component","District","Budget (Cr)","Status"],
                  "VDP_tender_queue.csv"
                )}
                className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
              >Export to Sheets</button>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">Plan ID</th>
                    <th className="py-2 pr-4">Component</th>
                    <th className="py-2 pr-4">District</th>
                    <th className="py-2 pr-4">Budget (Cr)</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id:"VDP-150", comp:"Adarsh Gram", dist:"Nagpur", budget:"₹1.5", status:"Pending State Vetting" },
                    { id:"Tender-003", comp:"Hostel", dist:"Pune", budget:"₹10.0", status:"Pending Tender Committee" },
                  ].map((r) => (
                    <tr key={r.id} className="border-t">
                      <td className="py-2 pr-4 font-semibold">{r.id}</td>
                      <td className="py-2 pr-4">{r.comp}</td>
                      <td className="py-2 pr-4">{r.dist}</td>
                      <td className="py-2 pr-4">{r.budget}</td>
                      <td className="py-2 pr-4">{r.status}</td>
                      <td className="py-2 pr-4 space-x-2">
                        <button onClick={() => alert(`${r.id} approved`)} className="rounded-md bg-green-600 text-white px-2 py-1 text-xs">Approve</button>
                        <button onClick={() => alert(`${r.id} requires action`)} className="rounded-md bg-amber-500 text-black px-2 py-1 text-xs">Action</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Governance tools */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <IACapacityTrend data={iaTrend} />
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">GIA Compliance Report</div>
            <div className="mt-2 text-sm text-slate-600">Institutions with Inactive CCTV/Electronic Monitoring Feeds</div>
            <div className="mt-3 text-3xl font-extrabold text-red-600">21 Institutions</div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
