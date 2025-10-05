import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

export function UtilizationLineChart({ data }: { data: { month: string; target: number; actual: number }[] }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-3 font-semibold">Financial Utilization: Target vs. Actual (FY 2024-25)</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `${v} Cr`} width={60} />
            <Tooltip formatter={(v: number) => `${v} Cr`} />
            <Legend />
            <Line type="monotone" dataKey="target" stroke="#3b82f6" strokeWidth={3} dot={false} name="Target (Allocated)" />
            <Line type="monotone" dataKey="actual" stroke="#ef4444" strokeWidth={3} dot={false} name="Actual (Utilized)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const PIE_COLORS = ["#ef4444", "#f59e0b", "#fb923c"]; // red/orange palette

export function BottleneckDonut({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-3 font-semibold">Bottleneck Distribution</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
              {data.map((_, i) => (
                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip formatter={(v: number) => `${v}%`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function FundFlowBarChart({ data }: { data: { month: string; central: number; state: number; ia: number }[] }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-3 font-semibold">Fund Flow Velocity — Central→State vs State→IA vs IA→EA (Last 12 months)</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `${v} Cr`} width={60} />
            <Tooltip formatter={(v: number) => `${v} Cr`} />
            <Legend />
            <Bar dataKey="central" name="Central→State" stackId="a" fill="#60a5fa" />
            <Bar dataKey="state" name="State→IAs" stackId="a" fill="#f59e0b" />
            <Bar dataKey="ia" name="IA→EAs (Expenditure)" stackId="a" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function IACapacityTrend({ data }: { data: { month: string; [agency: string]: number }[] }) {
  const colors = ["#2563eb", "#16a34a", "#f97316", "#dc2626", "#9333ea"];
  const keys = Object.keys(data[0]).filter((k) => k !== "month");
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-3 font-semibold">IA Capacity Monitor — Delay Trend (lower is better)</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
            <XAxis dataKey="month" />
            <YAxis width={60} />
            <Tooltip />
            <Legend />
            {keys.map((k, i) => (
              <Area key={k} type="monotone" dataKey={k} stroke={colors[i % colors.length]} fill={colors[i % colors.length]} fillOpacity={0.15} />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
