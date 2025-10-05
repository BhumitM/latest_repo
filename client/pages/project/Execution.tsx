import AppLayout from "@/components/layout/AppLayout";
import { useParams } from "react-router-dom";

export default function ProjectExecution() {
  const { id } = useParams();
  return (
    <AppLayout>
      <section className="container py-8">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-extrabold text-[hsl(var(--primary))]">Project Execution Monitoring — {id}</h1>
          <button onClick={() => (history.length > 1 ? window.history.back() : (window.location.href = "/"))} aria-label="Close" className="rounded-md p-2 hover:bg-slate-100">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">Milestone Tracker</div>
            <ol className="mt-3 space-y-2 text-sm">
              <li>Milestone 1 — Completed</li>
              <li className="text-red-600 font-semibold">Milestone 2 — Overdue — Requires Geo-Tagged Verification</li>
              <li>Milestone 3 — Pending</li>
            </ol>
            <div className="mt-6 font-semibold">Digital Evidence Gallery (Simulated)</div>
            <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-2 text-xs text-slate-600">
              <div className="aspect-video rounded bg-slate-100 grid place-items-center">Photo 1</div>
              <div className="aspect-video rounded bg-slate-100 grid place-items-center">Photo 2</div>
              <div className="aspect-video rounded bg-slate-100 grid place-items-center">Video 1</div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="font-semibold">GIS Map (Simulated)</div>
              <div className="mt-3 h-56 rounded bg-slate-100 grid place-items-center text-slate-600">Map of site location</div>
            </div>
            <button className="w-full rounded-md bg-[hsl(var(--accent))] px-4 py-2 font-bold text-black">Send Urgent Digital Alert to EA/IA</button>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
