import AppLayout from "@/components/layout/AppLayout";
import { useEffect, useState } from "react";

export default function PublicLanding() {
  const [visits, setVisits] = useState(0);
  const [fontScale, setFontScale] = useState(1);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const storedDay = localStorage.getItem("site-day");
    let count = Number(localStorage.getItem("site-visits") || 0);
    if (storedDay === today) {
      count += 1;
    } else {
      count = Math.floor(200 + Math.random() * 200); // simulate new day baseline
      localStorage.setItem("site-day", today);
    }
    localStorage.setItem("site-visits", String(count));
    setVisits(count);
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${16 * fontScale}px`;
    return () => {
      document.documentElement.style.fontSize = "";
    };
  }, [fontScale]);

  const lastUpdated = new Date().toLocaleString();

  return (
    <AppLayout>
      {/* Banner */}
      <section className="relative overflow-hidden bg-[hsl(var(--primary))] text-white">
        <div className="container py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-wider text-white/80 text-sm font-semibold">Government of India • MoSJE</p>
            <h1 className="mt-2 text-3xl md:text-5xl font-extrabold leading-tight">
              PM-AJAY: Uplifting SC Communities through Infrastructure and Education
            </h1>
            <p className="mt-4 text-white/90 max-w-prose">
              A national mission to strengthen villages, hostels and access to education for Scheduled Castes with accountable, data-driven governance.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="/login" className="inline-flex items-center rounded-md bg-[hsl(var(--accent))] px-5 py-2.5 font-semibold text-black shadow-sm hover:brightness-95">Login (RBAC)</a>
              <a href="#objectives" className="inline-flex items-center rounded-md border border-white/30 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Learn more</a>
            </div>
          </div>
          <div className="md:justify-self-end">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 max-w-md">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/70">At a glance</p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <Stat label="Villages Covered" value="4,500+" />
                <Stat label="SC Student Beneficiaries" value="1.2M+" />
                <Stat label="Central Funds (FY 24-25)" value="₹3,500 Cr" />
                <Stat label="Agencies (IA + EA)" value="4,910" />
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15),rgba(0,0,0,0)_60%)]" />
      </section>

      {/* Objectives */}
      <section id="objectives" className="container py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[hsl(var(--primary))]">Scheme Objectives</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card title="Improve socio-economic indicators via infrastructure" />
          <Card title="Increase literacy and enrollment of SC students" />
          <Card title="Provide adequate residential facilities (Hostels)" />
        </div>
      </section>

      {/* Demographics and Impact */}
      <section className="bg-slate-50 border-y">
        <div className="container py-12 md:py-16">
          <h3 className="text-xl md:text-2xl font-bold">Demographics & Impact (Simulated)</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <Impact title="Total Villages Covered" value="4,500+" tone="accent" />
            <Impact title="Total Beneficiaries (SC Students)" value="1.2 Million+" tone="success" />
            <Impact title="Total Central Funds Allocated (FY 2024-25)" value="₹3,500 Crores" tone="accent" />
          </div>
          <div className="mt-8 text-sm text-muted-foreground">Data is simulated for design and demonstration.</div>
        </div>
      </section>

      {/* Official Updates & Notices */}
      <section className="container py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-xl md:text-2xl font-bold text-[hsl(var(--primary))]">Official Notifications, Circulars & Press Releases</h3>
          <a href="#downloads" className="text-sm font-semibold text-[hsl(var(--accent))] underline">View all downloads</a>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
            <ul className="divide-y">
              {[
                { d: "05 Oct 2025", t: "Revised PM-AJAY Operational Guidelines (FY 2025-26)", tag: "Guidelines", href: "#" },
                { d: "28 Sep 2025", t: "Advisory: Timely UC Submission for Q2 to avoid CNA hold", tag: "Advisory", href: "#" },
                { d: "15 Sep 2025", t: "Press Release: 1.2M SC Students supported under PM-AJAY", tag: "Press Release", href: "#" },
              ].map((n, i) => (
                <li key={i} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-600">{n.d} • <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold">{n.tag}</span></div>
                    <a className="mt-1 block font-semibold hover:underline" href={n.href}>{n.t}</a>
                  </div>
                  <a className="text-sm text-[hsl(var(--accent))] underline whitespace-nowrap" href={n.href}>Download</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="font-semibold">Tenders & RFPs</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center justify-between"><span>RFP: Hostel Construction (Phase II)</span><a className="text-[hsl(var(--accent))] underline" href="#">View</a></li>
              <li className="flex items-center justify-between"><span>EOI: Digital Surveillance for GIA</span><a className="text-[hsl(var(--accent))] underline" href="#">View</a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Links & Helplines */}
      <section className="bg-slate-50 border-y">
        <div className="container py-12">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
              <div className="font-semibold">Important Links</div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                <LinkBtn href="#rti" label="RTI" />
                <LinkBtn href="#grievance" label="Grievance Redressal" />
                <LinkBtn href="#citizen-charter" label="Citizen Charter" />
                <LinkBtn href="#data-apis" label="Open Data & APIs" />
                <LinkBtn href="#guidelines" label="PM-AJAY Guidelines" />
                <LinkBtn href="#downloads" label="Downloads" />
              </div>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="font-semibold">Helplines</div>
              <ul className="mt-3 text-sm space-y-2">
                <li>PM-AJAY Toll-free: <span className="font-bold">1800-123-4567</span></li>
                <li>Email Support: <a className="text-[hsl(var(--accent))] underline" href="mailto:support@pm-ajay.gov.in">support@pm-ajay.gov.in</a></li>
                <li>Join Updates: <a className="text-[hsl(var(--accent))] underline" href="#">WhatsApp Channel</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Site info & accessibility */}
      <section className="container py-10">
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-600">Last Updated: <span className="font-semibold text-slate-800">{lastUpdated}</span></div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <span className="text-xs">A</span>
                <button onClick={() => setFontScale(0.9)} className={`h-7 w-7 rounded border ${fontScale===0.9?"bg-slate-100":""}`}>-</button>
                <button onClick={() => setFontScale(1)} className={`h-7 w-7 rounded border ${fontScale===1?"bg-slate-100":""}`}>A</button>
                <button onClick={() => setFontScale(1.1)} className={`h-7 w-7 rounded border ${fontScale===1.1?"bg-slate-100":""}`}>+</button>
              </div>
              <div className="h-5 w-px bg-slate-200" />
              <div className="flex items-center gap-2">
                <span className="text-xs">Language:</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold">English</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold">हिन्दी</span>
              </div>
              <div className="h-5 w-px bg-slate-200" />
              <div className="text-xs">Visitors Today: <span className="font-bold">{visits.toLocaleString()}</span></div>
            </div>
          </div>
        </div>
      </section>

    </AppLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/20 bg-white/10 p-4">
      <div className="text-white/70 text-xs font-semibold uppercase tracking-wide">{label}</div>
      <div className="mt-1 text-2xl font-extrabold">{value}</div>
    </div>
  );
}

function Card({ title }: { title: string }) {
  return (
    <div className="rounded-xl border p-6 shadow-sm bg-white">
      <h3 className="font-semibold text-lg leading-snug">{title}</h3>
      <div className="mt-4 h-1.5 w-16 rounded bg-[hsl(var(--accent))]"></div>
    </div>
  );
}

function Impact({ title, value, tone }: { title: string; value: string; tone: "accent" | "success" }) {
  return (
    <div className="rounded-xl bg-white border p-6 shadow-sm">
      <div className="text-sm text-slate-600">{title}</div>
      <div className={"mt-2 text-3xl font-extrabold " + (tone === "success" ? "text-[hsl(var(--success))]" : "text-[hsl(var(--accent))]")}>{value}</div>
    </div>
  );
}

function LinkBtn({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="inline-flex items-center justify-center rounded-md border px-3 py-2 font-semibold hover:bg-slate-50">
      {label}
    </a>
  );
}
