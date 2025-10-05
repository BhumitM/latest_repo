export type ComponentKey = "Adarsh Gram" | "GIA" | "Hostel";
export type StateKey =
  | "All India"
  | "Gujarat"
  | "Uttar Pradesh"
  | "Maharashtra"
  | "Tamil Nadu"
  | "Karnataka"
  | "Rajasthan"
  | "Bihar"
  | "Assam"
  | "Punjab"
  | "Haryana"
  | "Delhi"
  | "West Bengal"
  | "Odisha"
  | "Telangana"
  | "Andhra Pradesh"
  | "Kerala"
  | "Madhya Pradesh"
  | "Chhattisgarh"
  | "Jharkhand"
  | "Uttarakhand"
  | "Himachal Pradesh"
  | "Jammu & Kashmir";

export type Kpis = {
  agencies: number;
  utilizationPct: number;
  pendingUCs: number;
  breaches: number;
};

export type ComponentRow = {
  component: ComponentKey;
  totalProjects: number;
  fundsUtilizedPct: number;
  mappingPct: number;
  avgDelayDays: number;
};

export type StateData = {
  name: StateKey;
  kpis: Kpis;
  components: ComponentRow[];
};

export const NATIONAL_TOTAL_FUNDS_CR = 3500; // FY 24-25

export const nationalKpis: Kpis = {
  agencies: 4910,
  utilizationPct: 48.5,
  pendingUCs: 215,
  breaches: 340,
};

export const nationalComponents: ComponentRow[] = [
  { component: "Adarsh Gram", totalProjects: 2500, fundsUtilizedPct: 52, mappingPct: 98, avgDelayDays: 35 },
  { component: "GIA", totalProjects: 1500, fundsUtilizedPct: 45, mappingPct: 75, avgDelayDays: 50 },
  { component: "Hostel", totalProjects: 500, fundsUtilizedPct: 42, mappingPct: 90, avgDelayDays: 60 },
];

// Simulated state-level variations
const mk = (name: StateKey, util: number, ucs: number, breaches: number, agencies: number): StateData => ({
  name,
  kpis: { utilizationPct: util, pendingUCs: ucs, breaches, agencies },
  components: [
    { component: "Adarsh Gram", totalProjects: Math.round(120 + Math.random()*80), fundsUtilizedPct: util + (Math.random()*10-5), mappingPct: 95 + Math.random()*5, avgDelayDays: 25 + Math.round(Math.random()*20) },
    { component: "GIA", totalProjects: Math.round(80 + Math.random()*60), fundsUtilizedPct: util - 3 + (Math.random()*8-4), mappingPct: 70 + Math.random()*10, avgDelayDays: 40 + Math.round(Math.random()*20) },
    { component: "Hostel", totalProjects: Math.round(20 + Math.random()*40), fundsUtilizedPct: util - 6 + (Math.random()*8-4), mappingPct: 85 + Math.random()*10, avgDelayDays: 45 + Math.round(Math.random()*25) },
  ],
});

export const statesData: StateData[] = [
  mk("Gujarat", 54, 10, 8, 220),
  mk("Uttar Pradesh", 44, 38, 42, 520),
  mk("Maharashtra", 51, 14, 18, 410),
  mk("Tamil Nadu", 57, 9, 10, 280),
  mk("Karnataka", 49, 12, 16, 260),
  mk("Rajasthan", 43, 16, 24, 240),
  mk("Bihar", 39, 22, 30, 300),
  mk("Assam", 41, 11, 14, 120),
  mk("Punjab", 55, 5, 6, 140),
  mk("Haryana", 53, 6, 7, 130),
  mk("Delhi", 58, 2, 2, 90),
  mk("West Bengal", 46, 18, 22, 330),
  mk("Odisha", 47, 12, 14, 210),
  mk("Telangana", 52, 7, 9, 170),
  mk("Andhra Pradesh", 50, 9, 11, 190),
  mk("Kerala", 60, 3, 3, 160),
  mk("Madhya Pradesh", 45, 19, 21, 290),
  mk("Chhattisgarh", 42, 10, 13, 150),
  mk("Jharkhand", 40, 13, 18, 160),
  mk("Uttarakhand", 56, 4, 5, 110),
  mk("Himachal Pradesh", 59, 3, 3, 100),
  mk("Jammu & Kashmir", 48, 6, 7, 105),
];

export function getStateData(name: StateKey | null): StateData {
  if (!name || name === "All India") {
    return { name: "All India", kpis: nationalKpis, components: nationalComponents };
  }
  const s = statesData.find((x) => x.name === name);
  return s ?? { name: "All India", kpis: nationalKpis, components: nationalComponents };
}

export function monthlySeries() {
  const months = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];
  const targetTotal = NATIONAL_TOTAL_FUNDS_CR;
  const monthlyTarget = targetTotal / months.length;
  let cumTarget = 0;
  let cumActual = 0;
  const finalActual = targetTotal * (nationalKpis.utilizationPct/100);
  const lagCurve = [0.05,0.09,0.14,0.18,0.22,0.28,0.33,0.38,0.42,0.46,0.48,0.485];
  return months.map((m, idx) => {
    cumTarget += monthlyTarget;
    cumActual = finalActual * lagCurve[idx];
    return { month: m, target: Math.round(cumTarget), actual: Math.round(cumActual) };
  });
}

export const bottlenecks = [
  { name: "EA Performance Failure", value: 50 },
  { name: "IA Documentation / UC Lag", value: 30 },
  { name: "State/UT Tendering Delays", value: 20 },
];

export function utilizationColor(pct: number) {
  if (pct >= 55) return "text-[hsl(var(--success))]";
  if (pct >= 45) return "text-amber-500";
  return "text-red-600";
}
