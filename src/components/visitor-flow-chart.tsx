import type { VisitorFlow } from "@/lib/visitor-flow";
import type { ReactNode } from "react";

const pageLabel = (name: string) => name === "/" ? "Startsidan" : name;

export function VisitorFlowChart({ data, loading, error, source, period = "Senaste 30 dagarna", dateControls }: { data?: VisitorFlow; loading: boolean; error: boolean; source: string; period?: string; dateControls?: ReactNode }) {
  const columns = Array.from({ length: 5 }, (_, step) => (data?.nodes ?? []).filter((n) => n.step === step).sort((a, b) => b.value - a.value || a.name.localeCompare(b.name)));
  const positions = new Map<string, { x: number; y: number; height: number }>();
  columns.forEach((nodes, step) => {
    const total = nodes.reduce((sum, node) => sum + node.value, 0);
    const available = 410 - nodes.length * 38;
    let y = 54;
    nodes.forEach((node) => {
      const height = 26 + (total ? node.value / total * available : 0);
      positions.set(node.id, { x: 12 + step * 222, y, height });
      y += height + 12;
    });
  });
  const orderedLinks = [...(data?.links ?? [])].sort((a, b) => b.value - a.value);
  return (
    <section className="border-b border-border py-6" aria-label="Besökarnas flödeskarta">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl">Besökarnas väg genom sajten</h2>
          <p className="mt-2 text-sm text-muted-foreground">{period} · riktiga besök · {source === "all" ? "alla källor" : source}</p>
        </div>
        {data && <p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground">{data.visits}</span> besök · {data.uniqueVisitors} unika besökare</p>}
      </div>
      {dateControls}
      {loading ? <p className="flex h-64 items-center text-muted-foreground">Laddar flödeskarta…</p> : error ? <p role="alert" className="flex h-64 items-center text-destructive">Kunde inte hämta flödeskartan.</p> : !data?.visits ? <p className="py-12 text-muted-foreground">Inga riktiga besök registrerade för detta urval.</p> : (
        <>
          <div className="mt-6 overflow-x-auto">
            <svg viewBox="0 0 1100 490" className="h-auto w-full min-w-[900px]" role="img" aria-label={`Flödeskarta för ${data.visits} besök, från ingångssida till avslutat besök`}>
              <title>Besökarnas väg genom sajten</title>
              {["Ingångssida", "Sida 2 / avslut", "Sida 3 / avslut", "Sida 4 / avslut", "Fortsättning / avslut"].map((label, step) => <text key={label} x={12 + step * 222} y={24} className="fill-muted-foreground text-[12px]">{label}</text>)}
              {orderedLinks.map((link) => {
                const from = positions.get(link.source);
                const to = positions.get(link.target);
                const node = data.nodes.find((n) => n.id === link.source);
                if (!from || !to || !node) return null;
                const x = from.x + 8;
                const y = from.y + from.height / 2;
                const targetY = to.y + to.height / 2;
                return <path key={`${link.source}->${link.target}`} d={`M ${x} ${y} C ${x + 92} ${y}, ${to.x - 92} ${targetY}, ${to.x} ${targetY}`} fill="none" stroke="var(--primary)" strokeOpacity={0.14} strokeWidth={Math.max(2, Math.min(42, link.value / node.value * from.height * 0.5))} className="hover:stroke-primary hover:stroke-[var(--primary)] hover:opacity-80">
                  <title>{pageLabel(link.source.slice(link.source.indexOf(":") + 1))} → {pageLabel(link.target.slice(link.target.indexOf(":") + 1))}: {link.value} besök</title>
                </path>;
              })}
              {data.nodes.map((node) => {
                const pos = positions.get(node.id);
                if (!pos) return null;
                const label = pageLabel(node.name);
                return <g key={node.id}>
                  <title>{label}: {node.value} besök</title>
                  <rect x={pos.x} y={pos.y} width={8} height={pos.height} rx={2} className={node.name === "Avslutat besök" ? "fill-muted-foreground" : "fill-primary"} />
                  <text x={pos.x + 16} y={pos.y + 14} className="fill-foreground text-[12px]">{label.length > 25 ? `${label.slice(0, 24)}…` : label}</text>
                  <text x={pos.x + 16} y={pos.y + 30} className="fill-muted-foreground text-[11px]">{node.value} besök</text>
                </g>;
              })}
            </svg>
          </div>
          <p className="text-xs text-muted-foreground">Fyra första sidstegen per besök. Övriga sidor samlar mindre vanliga sidor. Avslutat besök betyder sista registrerade sidvisningen; efter 30 minuters inaktivitet börjar ett nytt besök.</p>
          <div className="mt-6">
            <h3 className="text-lg">Vanligaste sidövergångarna</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border text-muted-foreground"><tr><th className="py-2 font-normal">Från</th><th className="py-2 font-normal">Till</th><th className="py-2 text-right font-normal">Besök</th></tr></thead>
                <tbody>{orderedLinks.slice(0, 8).map((link) => <tr key={`${link.source}:${link.target}`} className="border-b border-border"><td className="max-w-48 break-all py-2 pr-3">{pageLabel(link.source.slice(link.source.indexOf(":") + 1))}</td><td className="max-w-48 break-all py-2 pr-3">{pageLabel(link.target.slice(link.target.indexOf(":") + 1))}</td><td className="py-2 text-right tabular-nums">{link.value}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  );
}