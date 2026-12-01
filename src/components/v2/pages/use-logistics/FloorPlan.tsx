type Labels = {
  aria: string;
  docks: string[];
  dockAlert: string;
  staging: string[];
  over: string;
  aisles: string;
  pallet: string;
  exit: string;
  nowTitle: string;
  now: string;
};

const DOCK_STATE = ["on", "on", "off", "warn", "on", "off", "on", "off"] as const;
const DOCK_FILL = { on: "#1FC7FF", off: "#1A1A1A", warn: "#F59E0B" };
const DOCK_STROKE = { on: "#1FC7FF", off: "#3F3F46", warn: "#F59E0B" };
// Pallet grid per staging area: number of pallets in each row of 6.
const STAGING_ROWS = [[6, 3], [6, 6, 2], [6, 6, 6, 6, 2], [6]];

export default function FloorPlan({ labels }: { labels: Labels }) {
  return (
    <svg viewBox="0 0 1160 490" width="100%" role="img" aria-label={labels.aria} className="block font-sans">
      <rect width="1160" height="490" rx="12" fill="#0E0E0E" />
      {labels.docks.map((d, i) => {
        const s = DOCK_STATE[i];
        const x = 70 + i * 130;
        return (
          <g key={d}>
            <rect x={x} y="40" width="100" height="56" rx="4" fill={DOCK_FILL[s]} stroke={DOCK_STROKE[s]} strokeWidth="2" />
            <text x={x + 50} y="74" textAnchor="middle" fontSize="15" fontWeight="600" fill={s === "off" ? "#9CA3AF" : "#0A0A0A"}>
              {d}
            </text>
          </g>
        );
      })}
      <line x1="460" y1="96" x2="460" y2="128" stroke="#F59E0B" strokeWidth="2" />
      <rect x="330" y="128" width="260" height="36" rx="4" fill="#F59E0B" />
      <text x="460" y="152" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0A0A0A">{labels.dockAlert}</text>
      {labels.staging.map((s, i) => {
        const x = 70 + i * 170;
        const warn = i === 2;
        return (
          <g key={s}>
            <rect x={x} y="200" width="140" height="130" rx="4" fill="#141414" stroke="#333333" />
            <text x={x + 70} y="226" textAnchor="middle" fontSize="13" fill="#9CA3AF">{s}</text>
            {STAGING_ROWS[i].flatMap((n, r) =>
              Array.from({ length: n }, (_, c) => (
                <rect key={`${r}-${c}`} x={x + 12 + c * 21} y={240 + r * 20} width="15" height="14" fill={warn ? "#F59E0B" : "#6B7280"} />
              )),
            )}
          </g>
        );
      })}
      <rect x="406" y="196" width="148" height="138" rx="6" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 5" />
      <text x="480" y="352" textAnchor="middle" fontSize="13" fontWeight="600" fill="#F59E0B">{labels.over}</text>
      {[200, 244, 288, 332].map((y) => (
        <rect key={y} x="760" y={y} width="320" height="26" rx="3" fill="#1A1A1A" stroke="#333333" />
      ))}
      <text x="760" y="188" fontSize="13" fill="#9CA3AF">{labels.aisles}</text>
      <rect x="930" y="244" width="24" height="26" fill="#1FC7FF" />
      <text x="964" y="262" fontSize="13" fill="#1FC7FF">{labels.pallet}</text>
      <rect x="70" y="390" width="300" height="70" rx="4" fill="none" stroke="#3F3F46" strokeDasharray="5 5" />
      <text x="220" y="430" textAnchor="middle" fontSize="14" fill="#9CA3AF">{labels.exit}</text>
      <rect x="430" y="390" width="650" height="70" rx="6" fill="#141414" stroke="#262626" />
      <text x="454" y="420" fontSize="14" fill="#FFFFFF" fontWeight="600">{labels.nowTitle}</text>
      <text x="454" y="444" fontSize="13" fill="#9CA3AF">{labels.now}</text>
    </svg>
  );
}
