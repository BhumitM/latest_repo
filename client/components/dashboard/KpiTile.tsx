import { cn } from "@/lib/utils";

export default function KpiTile({
  label,
  value,
  tone = "neutral",
  note,
}: {
  label: string;
  value: string;
  tone?: "neutral" | "alert" | "success";
  note?: string;
}) {
  const toneClass =
    tone === "alert"
      ? "bg-[hsl(var(--accent))] text-black border-transparent"
      : tone === "success"
      ? "bg-[hsl(var(--success))] text-white border-transparent"
      : "bg-white";
  return (
    <div className={cn("rounded-xl border p-5 shadow-sm", toneClass)}>
      <div className={cn("text-sm font-semibold", tone !== "neutral" ? "opacity-90" : "text-slate-600")}>
        {label}
      </div>
      <div className="mt-1 text-2xl font-extrabold leading-none">{value}</div>
      {note ? <div className="mt-2 text-xs opacity-80">{note}</div> : null}
    </div>
  );
}
