import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/useAuth";
import KpiTile from "@/components/dashboard/KpiTile";
import { BottleneckDonut, UtilizationLineChart } from "@/components/dashboard/Charts";
import StateGridMap from "@/components/dashboard/StateGridMap";
import {
  bottlenecks,
  getStateData,
  monthlySeries,
  nationalComponents,
  nationalKpis,
  NATIONAL_TOTAL_FUNDS_CR,
  StateKey,
  utilizationColor,
} from "@/mocks/nationalData";
import { useMemo, useState } from "react";

export default function NationalDashboard() {
  const { role } = useAuth();
  const allowed = role === "mosje";
  const [selectedState, setSelectedState] = useState<StateKey | "All India">("All India");

  const stateData = useMemo(() => getStateData(selectedState), [selectedState]);
  const series = useMemo(() => monthlySeries(), []);

  const kpis = allowed ? stateData.kpis : nationalKpis; // if not allowed, still show national stub

  const componentRows = allowed ? stateData.components : nationalComponents;

  const exportCsv = () => {
    const header = ["Component","Total Projects","Funds Utilized (%)","EA Mapping (%)","Avg Delay (Days)"];
    const rows = componentRows.map((r) => [r.component, r.totalProjects, r.fundsUtilizedPct.toFixed(1), r.mappingPct.toFixed(1), r.avgDelayDays]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedState.replace(/\s+/g,"_")}_component_summary.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppLayout>
      <section className="container py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">PM-AJAY National Governance Dashboard</h1>
            <p className="text-sm text-slate-600">Macro financial health and accountability tracking. {allowed ? "Full MoSJE access." : "Restricted view."}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm">Filter:</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold">{selectedState}</span>
            {selectedState !== "All India" && (
              <button onClick={() => setSelectedState("All India")} className="text-sm underline text-[hsl(var(--accent))]">Clear</button>
            )}
          </div>
        </div>

        {/* Section A: KPIs */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiTile label="Total Agencies Mapped (IA + EA)" value={`${nationalKpis.agencies.toLocaleString()} Agencies`} />
          <KpiTile label="Overall Financial Utilization Rate" value={`${kpis.utilizationPct.toFixed(1)}%`} tone={kpis.utilizationPct < 60 ? "alert" : "neutral"} note={`Target vs. Actual • Total FY Allocation: ₹${NATIONAL_TOTAL_FUNDS_CR.toLocaleString()} Cr`} />
          <KpiTile label="Pending Utilization Certificates (UCs)" value={`${kpis.pendingUCs} UCs Overdue`} tone="alert" note="Primary cause of fund hold and delayed releases" />
          <KpiTile label="> 60 Days Timeline Breaches" value={`${kpis.breaches} Projects`} tone={kpis.breaches > 200 ? "alert" : "neutral"} />
        </div>

        {/* Section A: Visualizations */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <UtilizationLineChart data={series} />
          </div>
          <div>
            <BottleneckDonut data={bottlenecks} />
          </div>
        </div>

        {/* Section B: Accountability & Geo Oversight */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <StateGridMap selected={selectedState} onSelect={setSelectedState} />
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold mb-3">System-Level Constraint Monitor</div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between"><span>CNA/TSA Integration Status</span><span className="rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-xs font-bold">System Alignment 90% Complete</span></li>
              <li className="flex items-center justify-between"><span>Current Funds on CNA Hold</span><span className="font-extrabold text-red-600">₹400 Cr</span></li>
            </ul>
            <div className="mt-4 text-xs text-slate-600">Funds held until UC clearance and alignment completion.</div>
          </div>
        </div>

        {/* Cross-Component Performance Summary */}
        <div className="mt-10 rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Cross-Component Performance Summary — {selectedState}</div>
            <button onClick={exportCsv} className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50">Export to Sheets</button>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="py-2 pr-4">Component</th>
                  <th className="py-2 pr-4">Total Projects</th>
                  <th className="py-2 pr-4">Funds Utilized</th>
                  <th className="py-2 pr-4">EA Mapping Completeness</th>
                  <th className="py-2 pr-4">Average Delay (Days)</th>
                </tr>
              </thead>
              <tbody>
                {componentRows.map((r) => (
                  <tr key={r.component} className="border-t">
                    <td className="py-2 pr-4 font-semibold">{r.component}</td>
                    <td className="py-2 pr-4">{r.totalProjects.toLocaleString()}</td>
                    <td className={`py-2 pr-4 font-bold ${utilizationColor(r.fundsUtilizedPct)}`}>{r.fundsUtilizedPct.toFixed(1)}%</td>
                    <td className="py-2 pr-4">{r.mappingPct.toFixed(1)}%</td>
                    <td className="py-2 pr-4">{r.avgDelayDays}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section C: Action & Compliance Workflows */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="font-semibold">UC Audit & Approval Queue — Awaiting Final MoSJE Clearance</div>
              <div className="rounded-full bg-[hsl(var(--accent))] px-3 py-1 text-sm font-bold text-black">45 UCs</div>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-600">
                    <th className="py-2 pr-4">UC ID</th>
                    <th className="py-2 pr-4">IA Agency</th>
                    <th className="py-2 pr-4">Project ID</th>
                    <th className="py-2 pr-4">Amount</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Days Pending</th>
                    <th className="py-2 pr-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id:"UC-00521", agency:"IA/GJ/099", project:"VDP-1200", amt:"₹40 Cr", status:"Pending Central Audit", days:45 },
                    { id:"UC-00531", agency:"IA/UP/210", project:"AG-980", amt:"₹22 Cr", status:"Pending Central Audit", days:37 },
                    { id:"UC-00542", agency:"IA/RJ/055", project:"AG-1150", amt:"₹12 Cr", status:"Pending Release", days:28 },
                  ].map((r)=> (
                    <tr key={r.id} className="border-t">
                      <td className="py-2 pr-4 font-semibold">{r.id}</td>
                      <td className="py-2 pr-4">{r.agency}</td>
                      <td className="py-2 pr-4">{r.project}</td>
                      <td className="py-2 pr-4">{r.amt}</td>
                      <td className="py-2 pr-4">{r.status}</td>
                      <td className="py-2 pr-4">{r.days}</td>
                      <td className="py-2 pr-4"><button className="rounded-md border px-2 py-1 text-xs hover:bg-slate-50">View</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="font-semibold">GIA Electronic Monitoring Compliance</div>
              <div className="mt-3 text-sm text-slate-600">Institutions Non-Compliant (Missing Login Credentials)</div>
              <div className="mt-2 text-3xl font-extrabold text-red-600">21% <span className="text-base font-semibold text-slate-700">(315 Institutions)</span></div>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="font-semibold">External Audit & Governance</div>
              <ul className="mt-3 grid gap-2 text-sm">
                <li><a className="text-[hsl(var(--accent))] underline" href="#registry">Capital Asset Tracking Registry</a></li>
                <li><a className="text-[hsl(var(--accent))] underline" href="#reports">Historical Audit Reports</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
