import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/useAuth";
import KpiTile from "@/components/dashboard/KpiTile";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function EADashboard() {
  const { role } = useAuth();
  const allowed = role === "ea";

  const eaName = useMemo(() => sessionStorage.getItem("pm-ajay-ea") || "EA/MH/101-A", []);

  const kpis = {
    active: 3,
    next: "Foundation Slab (Due in 5 Days)",
    score: 92,
    pendingEvidence: 1,
  };

  const workOrders = [
    { id:"HH-502-A", comp:"Hostel", work:"Structural Frame", milestone:"Roofing Complete", deadline:"30/11/2025", project:"HH-502" },
    { id:"VDP-501-A", comp:"Adarsh Gram", work:"Road Construction", milestone:"Foundation Slab", deadline:"15/10/2025", project:"VDP-501", alert:true },
    { id:"GIA-110-C", comp:"GIA", work:"Service Delivery (Training)", milestone:"Final Report Due", deadline:"05/11/2025", project:"GIA-110" },
  ];

  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ projectId:"", milestone:"", files:[] as File[], coords:"" });
  const [submissions, setSubmissions] = useState<Array<{projectId:string; milestone:string; time:string; coords:string}>>([]);

  const exportCsv = (rows: any[], header: string[], name: string) => {
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
  };

  const openEvidenceForm = (projectId?: string) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        setForm((f) => ({ ...f, coords: `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`, projectId: projectId || f.projectId }));
      });
    }
    if (projectId) setForm((f) => ({ ...f, projectId }));
    setFormOpen(true);
  };

  const submitEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    const time = new Date().toISOString();
    setSubmissions((s) => [{ projectId: form.projectId, milestone: form.milestone, time, coords: form.coords }, ...s]);
    setFormOpen(false);
    setForm({ projectId: "", milestone: "", files: [], coords: form.coords });
    alert("Evidence submitted. Ensure captures are time-stamped and geo-referenced.");
  };

  if (!allowed) {
    return (
      <AppLayout>
        <section className="container py-10">
          <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">Access restricted</h1>
          <p className="mt-2 text-slate-700">Only Executing Agency (EA) users can access this panel.</p>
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
            <div className="text-xs uppercase tracking-wider text-slate-600">Work Order & Progress Submission Panel</div>
            <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">EA Dashboard: {eaName}</h1>
          </div>
          <button onClick={() => openEvidenceForm()} className="inline-flex items-center rounded-md bg-[hsl(var(--accent))] px-4 py-2 font-bold text-black shadow hover:brightness-95">SUBMIT GEO-TAGGED PROGRESS & EVIDENCE</button>
        </div>

        {/* KPIs (execution-only) */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiTile label="Active Work Orders" value={`${kpis.active} Projects`} />
          <KpiTile label="Next Milestone Due" value={kpis.next} tone="alert" />
          <KpiTile label="Current Performance Score" value={`${kpis.score}%`} tone="success" />
          <KpiTile label="Pending Evidence Submissions" value={`${kpis.pendingEvidence} Submission`} tone="alert" />
        </div>

        {/* Work orders */}
        <div className="mt-8 rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Active Work Orders</div>
            <button
              onClick={() => exportCsv(
                workOrders.map((w) => [w.id, w.comp, w.work, w.milestone, w.deadline]),
                ["Contract ID","Component","Assigned Work","Current Milestone","Deadline"],
                "EA_work_orders.csv"
              )}
              className="rounded-md border px-3 py-1.5 text-sm font-semibold hover:bg-slate-50"
            >Export to Sheets</button>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-slate-600">
                  <th className="py-2 pr-4">Contract ID</th>
                  <th className="py-2 pr-4">Component</th>
                  <th className="py-2 pr-4">Assigned Work</th>
                  <th className="py-2 pr-4">Current Milestone</th>
                  <th className="py-2 pr-4">Deadline</th>
                  <th className="py-2 pr-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {workOrders.map((w) => (
                  <tr key={w.id} className={`border-t ${w.alert ? "bg-red-50" : ""}`}>
                    <td className="py-2 pr-4 font-semibold">{w.id}</td>
                    <td className="py-2 pr-4">{w.comp}</td>
                    <td className="py-2 pr-4">{w.work}</td>
                    <td className="py-2 pr-4">{w.milestone}</td>
                    <td className="py-2 pr-4">{w.deadline}{w.alert ? " (Red Alert)" : ""}</td>
                    <td className="py-2 pr-4 space-x-2 whitespace-nowrap">
                      <button onClick={() => openEvidenceForm(w.project)} className="rounded-md bg-[hsl(var(--accent))] text-black px-2 py-1 text-xs">Submit Evidence</button>
                      <Link to={`/project/${w.project}`} className="rounded-md border px-2 py-1 text-xs hover:bg-slate-50">Work Details</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment status (non-financial) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">Payment Status</div>
            <div className="mt-2 text-sm text-slate-700">Last Claim Status:</div>
            <div className="mt-1 text-lg font-bold">Claim Submitted: Awaiting IA Verification</div>
            <div className="mt-2 text-xs text-slate-600">Payment is contingent on IA verification of your Milestone 2 submission. Ensure all digital evidence is uploaded.</div>
          </div>
          <div className="lg:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">Recent Evidence Submissions</div>
            <ul className="mt-3 space-y-2 text-sm">
              {submissions.length === 0 ? (
                <li className="text-slate-600">No submissions yet.</li>
              ) : (
                submissions.map((s, i) => (
                  <li key={i} className="flex items-center justify-between border-b py-1">
                    <span className="font-semibold">{s.projectId}</span>
                    <span>{s.milestone}</span>
                    <span className="text-slate-600">{new Date(s.time).toLocaleString()}</span>
                    <span className="text-slate-500">{s.coords}</span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        {/* Evidence Submission Modal */}
        {formOpen && (
          <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-xl border bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="font-bold">Submit Geo-tagged Progress & Evidence</div>
                <button onClick={() => setFormOpen(false)} aria-label="Close" className="rounded-md p-1 hover:bg-slate-100">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <form onSubmit={submitEvidence} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Project ID</label>
                  <input value={form.projectId} onChange={(e) => setForm((f) => ({ ...f, projectId: e.target.value }))} required className="w-full rounded-md border px-3 py-2" placeholder="e.g., VDP-501" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Milestone Achieved</label>
                  <input value={form.milestone} onChange={(e) => setForm((f) => ({ ...f, milestone: e.target.value }))} required className="w-full rounded-md border px-3 py-2" placeholder="e.g., Foundation Slab" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Upload Evidence (Photo/Video)</label>
                  <input type="file" accept="image/*,video/*" multiple onChange={(e) => setForm((f) => ({ ...f, files: Array.from(e.target.files || []) }))} className="block w-full text-sm" />
                  <div className="mt-1 text-xs text-slate-600">Files will be time-stamped on submission. Location: {form.coords || "detecting..."}</div>
                </div>
                <button type="submit" className="w-full rounded-md bg-[hsl(var(--accent))] text-black font-bold py-2">Submit Evidence</button>
              </form>
            </div>
          </div>
        )}
      </section>
    </AppLayout>
  );
}
