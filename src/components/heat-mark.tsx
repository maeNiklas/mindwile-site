/** Mindwile's lead-heat symbol: hotter leads have a larger red dot. */
export function HeatMark({ heat, delay = 0, subtle = false }: { heat: 1 | 2 | 3 | 4 | 5; delay?: number; subtle?: boolean }) {
  const total = 44;
  const gap = 3;
  const dot = 6 + heat * 2.4;
  const bar = total - dot - gap;
  const visibleDot = subtle ? dot * 0.7 : dot;
  return (
    <span className={`flex items-center ${subtle ? "opacity-75" : ""}`} style={{ width: bar + gap + visibleDot, gap }} aria-label={`Värme ${heat} av 5`} title={`Värme ${heat}/5`}>
      <span className={`${subtle ? "h-1" : "h-2"} shrink-0 rounded-full bg-primary`} style={{ width: bar }} />
      <span className="relative flex shrink-0 items-center justify-center" style={{ width: visibleDot, height: visibleDot }}>
        <span className={`absolute inset-0 rounded-full ${subtle ? "bg-hot/25" : "bg-hot/50"} motion-safe:animate-ping`} style={{ animationDelay: `${delay}s`, animationDuration: subtle ? "2s" : undefined }} />
        <span className="relative h-full w-full rounded-full bg-hot" />
      </span>
    </span>
  );
}