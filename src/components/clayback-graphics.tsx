// Programmatic halftone / dot graphics for the Clayback 2026 page.
// Every value is deterministic and rounded so server and browser render identically.

const r2 = (n: number) => Math.round(n * 100) / 100;

const DIGITS: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
};

type Dot = { x: number; y: number; r: number; o?: number };

function Dots({ dots, width, height, className, label }: { dots: Dot[]; width: number; height: number; className?: string; label?: string }) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      fill="currentColor"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {dots.map((d, i) => (
        <circle key={i} cx={r2(d.x)} cy={r2(d.y)} r={r2(d.r)} {...(d.o !== undefined ? { opacity: d.o } : {})} />
      ))}
    </svg>
  );
}

/** A number drawn as a cluster of halftone dots. */
export function HalftoneNumber({ text, scale = 3, backdrop = false, className }: { text: string; scale?: number; backdrop?: boolean; className?: string }) {
  const columns: boolean[][] = [];
  [...text].forEach((ch, index) => {
    const glyph = DIGITS[ch];
    if (!glyph) {
      columns.push(Array<boolean>(7).fill(false), Array<boolean>(7).fill(false));
      return;
    }
    for (let c = 0; c < 5; c++) columns.push(glyph.map(row => row[c] === '1'));
    if (index < text.length - 1) columns.push(Array<boolean>(7).fill(false));
  });
  const width = columns.length * scale;
  const height = 7 * scale;
  const dots: Dot[] = [];
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      const on = columns[Math.floor(x / scale)]?.[Math.floor(y / scale)] ?? false;
      const wave = 0.5 + 0.5 * Math.sin(x * 0.42 + y * 0.6);
      if (on) dots.push({ x: x + 0.5, y: y + 0.5, r: 0.2 + 0.3 * wave });
      else if (backdrop) dots.push({ x: x + 0.5, y: y + 0.5, r: 0.07 + 0.07 * wave, o: 0.45 });
    }
  }
  return <Dots dots={dots} width={width} height={height} {...(className ? { className } : {})} label={text} />;
}

/** Golden-angle spiral of dots that grow outward, with a clear centre. */
export function DotSpiral({ className }: { className?: string }) {
  const dots: Dot[] = [];
  const n = 560;
  for (let i = 70; i < n; i++) {
    const a = i * 2.39996323;
    const rad = Math.sqrt(i / n) * 47;
    dots.push({ x: 50 + Math.cos(a) * rad, y: 50 + Math.sin(a) * rad, r: 0.35 + 1.55 * (i / n) });
  }
  return <Dots dots={dots} width={100} height={100} {...(className ? { className } : {})} />;
}

/** One ring of evenly spaced dots. */
export function DotRing({ count, radius, size, className }: { count: number; radius: number; size: number; className?: string }) {
  const dots: Dot[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    dots.push({ x: 50 + Math.cos(a) * radius, y: 50 + Math.sin(a) * radius, r: size * (0.7 + 0.3 * Math.sin(a * 3)) });
  }
  return <Dots dots={dots} width={100} height={100} {...(className ? { className } : {})} />;
}

/** Abstract halftone bloom: a dot cluster growing outward in petals. */
export function DotBloom({ className }: { className?: string }) {
  const dots: Dot[] = [];
  const n = 760;
  for (let i = 4; i < n; i++) {
    const a = i * 2.39996323;
    const t = i / n;
    const rad = Math.sqrt(t) * 47;
    const petal = Math.pow(0.5 + 0.5 * Math.cos(6 * a + rad * 0.09), 1.4);
    const size = (0.25 + 1.7 * petal) * (0.45 + 0.75 * Math.sin(Math.PI * Math.min(1, t * 1.15)));
    if (size > 0.2) dots.push({ x: 50 + Math.cos(a) * rad, y: 50 + Math.sin(a) * rad, r: size });
  }
  return <Dots dots={dots} width={100} height={100} {...(className ? { className } : {})} />;
}

/** Woven backdrop of dots whose size follows a slow wave. */
export function DotTapestry({ cols, rows, className }: { cols: number; rows: number; className?: string }) {
  const dots: Dot[] = [];
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      const wave = 0.5 + 0.5 * Math.sin(x * 0.55 + y * 0.2) * Math.cos(y * 0.5 - x * 0.15);
      dots.push({ x: x + 0.5, y: y + 0.5, r: 0.08 + 0.36 * wave });
    }
  }
  return <Dots dots={dots} width={cols} height={rows} {...(className ? { className } : {})} />;
}

const inRound = (x: number, y: number, x0: number, y0: number, x1: number, y1: number, rad: number) => {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.min(Math.max(x, x0 + rad), x1 - rad);
  const cy = Math.min(Math.max(y, y0 + rad), y1 - rad);
  return (x - cx) ** 2 + (y - cy) ** 2 <= rad * rad + 0.3;
};
const inCircle = (x: number, y: number, cx: number, cy: number, rad: number) => (x - cx) ** 2 + (y - cy) ** 2 <= rad * rad;

/** 40 × 40 dot-art robot. Returns dot strength 0–1 for a cell, or -1 for a bright highlight. */
function robotCell(x: number, y: number): number {
  const m = x > 19.5 ? 39 - x : x; // mirror around the centre line
  // face details (hollow)
  if (inCircle(m, y, 13.5, 16, 2.9)) return inCircle(m, y, 14.2, 15.2, 0.8) ? -1 : 0;
  if (y >= 21 && y <= 22 && m >= 15 && !(y === 21 && m > 16)) return 0;
  if (y === 21 && m === 15) return 0;
  // chest light
  if (inCircle(m, y, 19.5, 31, 1.6)) return -1;
  if (y === 34 && m >= 15) return 0;
  // antenna
  if (inCircle(m, y, 19.5, 3, 1.9)) return 1;
  if (m >= 19 && y >= 5 && y <= 8) return 0.7;
  // head, ears, body, arms, feet
  if (inRound(m, y, 7, 9, 32, 25, 5)) return 0.55 + 0.45 * ((y - 9) / 16);
  if (inRound(m, y, 4, 14, 6, 20, 1)) return 0.6;
  if (m >= 17 && y === 26) return 0.5;
  if (inRound(m, y, 11, 27, 28, 36, 3)) return 0.5 + 0.5 * ((y - 27) / 9);
  if (inRound(m, y, 6, 28, 9, 34, 1.5)) return 0.65;
  if (inRound(m, y, 12, 37, 17, 39, 1)) return 0.9;
  return 0.0001;
}

/** Cute GTM robot drawn in halftone dots. */
export function DotRobot({ className }: { className?: string }) {
  const dots: Dot[] = [];
  for (let x = 0; x < 40; x++) {
    for (let y = 0; y < 40; y++) {
      const v = robotCell(x, y);
      if (v === 0) continue;
      if (v === -1) dots.push({ x: x + 0.5, y: y + 0.5, r: 0.5 });
      else if (v < 0.01) dots.push({ x: x + 0.5, y: y + 0.5, r: 0.06, o: 0.35 });
      else dots.push({ x: x + 0.5, y: y + 0.5, r: 0.2 + 0.27 * v });
    }
  }
  return <Dots dots={dots} width={40} height={40} {...(className ? { className } : {})} label="Robot ritad i prickar" />;
}
