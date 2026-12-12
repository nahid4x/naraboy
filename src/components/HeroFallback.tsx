// Static SVG network + CSS orb. Used on mobile, low-end devices, reduced motion, or when WebGL is unavailable.
function build() {
  const n = 48;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const ry = 0.55;
  const rx = 0.35;
  const pts = Array.from({ length: n }, (_, i) => {
    const y0 = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y0 * y0);
    const a = golden * i;
    let x = Math.cos(a) * rad;
    let z = Math.sin(a) * rad;
    let y = y0;
    const x1 = x * Math.cos(ry) + z * Math.sin(ry);
    z = -x * Math.sin(ry) + z * Math.cos(ry);
    x = x1;
    const y1 = y * Math.cos(rx) - z * Math.sin(rx);
    z = y * Math.sin(rx) + z * Math.cos(rx);
    y = y1;
    return { x: x * 190, y: y * 190, z };
  });
  const edges: [number, number][] = [];
  const link = Math.sqrt((4 * Math.PI * 190 * 190) / n) * 1.4;
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < link * 0.8) edges.push([i, j]);
  return { pts, edges };
}
const { pts, edges } = build();

export default function HeroFallback() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="-230 -230 460 460"
        className="absolute right-[-35%] top-[16%] h-[100vw] w-[100vw] opacity-60 md:right-[-8%] md:top-1/2 md:h-[40rem] md:w-[40rem] md:-translate-y-1/2 md:opacity-90"
      >
        <defs>
          <radialGradient id="orb" cx="32%" cy="28%" r="75%">
            <stop offset="0%" stopColor="#f2f8ff" />
            <stop offset="18%" stopColor="#9fb4c8" />
            <stop offset="45%" stopColor="#3b4756" />
            <stop offset="100%" stopColor="#0b1016" />
          </radialGradient>
        </defs>
        <g className="animate-[spin_160s_linear_infinite]" style={{ transformOrigin: "center" }}>
          {edges.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke="#22d3ee" strokeOpacity="0.22" strokeWidth="0.8" />
          ))}
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.z > 0 ? 2.6 : 1.6} fill="#bfe3ff" opacity={p.z > 0 ? 0.95 : 0.45} />
          ))}
        </g>
        <circle r="58" fill="url(#orb)" />
      </svg>
    </div>
  );
}
