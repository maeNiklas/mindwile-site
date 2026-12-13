import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { dailyRealVisitors } from "@/lib/visitor-statistics";

type Statistics = ReturnType<typeof dailyRealVisitors>;
const config = { visitors: { label: "Riktiga besökare", color: "var(--primary)" } };
const dateLabel = (value: string) => new Date(`${value}T12:00:00Z`).toLocaleDateString("sv-SE", { day: "numeric", month: "short", timeZone: "Europe/Stockholm" });

export function VisitorChart({ data, loading, error }: { data?: Statistics; loading: boolean; error: boolean }) {
  return (
    <section className="mt-10 border-y border-border py-6" aria-label="Besökare de senaste 30 dagarna">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl">Riktiga besökare · senaste 30 dagarna</h2>
          <p className="mt-2 text-sm text-muted-foreground">Unika besökare per dag · svensk tid · egna besök och botar exkluderade</p>
        </div>
        {data && <p className="text-sm text-muted-foreground"><span className="text-xl font-semibold text-foreground">{data.uniqueVisitors}</span> unika besökare under perioden</p>}
      </div>
      {loading ? <p className="flex h-64 items-center text-muted-foreground">Laddar statistik…</p> : error ? <p role="alert" className="flex h-64 items-center text-destructive">Kunde inte hämta statistiken.</p> : data ? (
        <>
          <ChartContainer config={config} className="mt-6 h-64 w-full aspect-auto">
            <BarChart accessibilityLayer data={data.days} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--border)" />
              <XAxis dataKey="date" tickFormatter={dateLabel} tickLine={false} axisLine={false} minTickGap={28} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent labelFormatter={(value) => dateLabel(String(value))} />} />
              <Bar dataKey="visitors" fill="var(--color-visitors)" radius={[3, 3, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ChartContainer>
          {data.uniqueVisitors === 0 && <p className="mt-3 text-sm text-muted-foreground">Inga riktiga besökare registrerade under perioden.</p>}
        </>
      ) : null}
    </section>
  );
}