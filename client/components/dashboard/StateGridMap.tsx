import { StateKey, statesData } from "@/mocks/nationalData";

// A square cartogram (grid map) approximating India layout.
// Each state occupies a grid cell; color encodes utilization performance.

type Cell = { key: StateKey; row: number; col: number };

const cells: Cell[] = [
  { key: "Jammu & Kashmir", row: 1, col: 6 },
  { key: "Himachal Pradesh", row: 2, col: 6 },
  { key: "Punjab", row: 3, col: 5 },
  { key: "Haryana", row: 3, col: 6 },
  { key: "Delhi", row: 3, col: 7 },
  { key: "Uttarakhand", row: 3, col: 8 },
  { key: "Uttar Pradesh", row: 4, col: 8 },
  { key: "Rajasthan", row: 4, col: 5 },
  { key: "Gujarat", row: 5, col: 4 },
  { key: "Madhya Pradesh", row: 5, col: 7 },
  { key: "Maharashtra", row: 6, col: 5 },
  { key: "Chhattisgarh", row: 6, col: 8 },
  { key: "Jharkhand", row: 6, col: 10 },
  { key: "West Bengal", row: 6, col: 11 },
  { key: "Bihar", row: 5, col: 10 },
  { key: "Odisha", row: 7, col: 10 },
  { key: "Telangana", row: 7, col: 6 },
  { key: "Andhra Pradesh", row: 8, col: 6 },
  { key: "Karnataka", row: 7, col: 4 },
  { key: "Kerala", row: 8, col: 3 },
  { key: "Tamil Nadu", row: 8, col: 5 },
  { key: "Assam", row: 5, col: 12 },
];

function utilColor(p: number) {
  if (p >= 55) return "bg-green-600";
  if (p >= 45) return "bg-amber-500";
  return "bg-red-600";
}

export default function StateGridMap({
  selected,
  onSelect,
}: {
  selected: StateKey | "All India";
  onSelect: (s: StateKey | "All India") => void;
}) {
  const byName = Object.fromEntries(statesData.map((s) => [s.name, s]));
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">Geo-Spatial Performance Map</div>
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded-sm bg-green-600"></span> High Utilization</span>
          <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded-sm bg-amber-500"></span> Mid</span>
          <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded-sm bg-red-600"></span> Low</span>
        </div>
      </div>
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <div className="grid grid-cols-14 gap-2" style={{ gridAutoRows: "28px" }}>
          <button
            onClick={() => onSelect("All India")}
            className={`col-span-3 row-span-1 rounded text-xs font-semibold border ${selected === "All India" ? "bg-[hsl(var(--accent))] text-black" : "bg-slate-100 hover:bg-slate-200"}`}
          >
            All India
          </button>
          {cells.map((c) => {
            const s = byName[c.key];
            const util = s?.kpis.utilizationPct ?? 50;
            const active = selected === c.key;
            return (
              <button
                key={c.key}
                onClick={() => onSelect(c.key)}
                style={{ gridColumnStart: c.col, gridRowStart: c.row }}
                className={`rounded text-[10px] leading-3 text-white font-semibold border border-black/5 px-1 ${utilColor(util)} ${active ? "ring-2 ring-[hsl(var(--accent))] ring-offset-1" : ""}`}
                title={`${c.key}: ${util.toFixed(0)}% utilization`}
              >
                {c.key}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
