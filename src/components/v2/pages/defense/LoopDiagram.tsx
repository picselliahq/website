type Labels = Record<string, string>;

const BOX = "#171717";
const LINE = "#3F3F46";

function Node({ x, y, w, h, title, sub }: { x: number; y: number; w: number; h: number; title: string; sub?: string }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={BOX} stroke={LINE} />
      <text x={cx} y={sub ? y + 38 : y + h / 2 + 6} textAnchor="middle" fontSize="17" fontWeight="600" fill="#FFFFFF">{title}</text>
      {sub && <text x={cx} y={y + 60} textAnchor="middle" fontSize="13" fill="#9CA3AF">{sub}</text>}
    </g>
  );
}

export default function LoopDiagram({ l, aria }: { l: Labels; aria: string }) {
  const sensors = [l.drones, l.aircraft, l.cameras, l.vehicles];
  const steps: [string, string][] = [
    [l.lake, l.lakeSub],
    [l.labeling, l.labelingSub],
    [l.training, l.trainingSub],
    [l.registry, l.registrySub],
    [l.monitoring, l.monitoringSub],
  ];
  return (
    <svg viewBox="0 0 1200 520" className="block h-auto w-full min-w-[900px]" role="img" aria-label={aria}>
      <defs>
        <marker id="def-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#6B7280" /></marker>
        <marker id="def-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1ADE84" /></marker>
      </defs>
      <text x="20" y="44" fontSize="14" fill="#9CA3AF">{l.sensors}</text>
      {sensors.map((s, i) => <Node key={s} x={20} y={70 + i * 92} w={190} h={64} title={s} />)}
      <rect x="290" y="60" width="890" height="420" rx="16" fill="rgba(26,222,132,0.03)" stroke="#1ADE84" strokeWidth="1.5" strokeDasharray="8 6" />
      <text x="314" y="96" fontSize="15" fontWeight="600" fill="#FFFFFF">{l.network}</text>
      <text x="314" y="118" fontSize="13" fill="#9CA3AF">{l.noInternet}</text>
      {[102, 194, 286, 378].map((y) => <line key={y} x1="210" y1={y} x2="286" y2="212" stroke="#4B5563" strokeWidth="2" markerEnd="url(#def-ah)" />)}
      <rect x="232" y="186" width="96" height="52" rx="6" fill="#0A0A0A" stroke="#6B7280" />
      <text x="280" y="208" textAnchor="middle" fontSize="12" fill="#D1D5DB">{l.secure}</text>
      <text x="280" y="224" textAnchor="middle" fontSize="12" fill="#D1D5DB">{l.media}</text>
      {steps.map(([t, s], i) => <Node key={t} x={330 + i * 170} y={170} w={150} h={84} title={t} sub={s} />)}
      {[480, 650, 820, 990].map((x) => <line key={x} x1={x} y1="212" x2={x + 16} y2="212" stroke="#6B7280" strokeWidth="2" markerEnd="url(#def-ah)" />)}
      <path d="M 1085 254 L 1085 300 L 405 300 L 405 258" fill="none" stroke="#1ADE84" strokeWidth="2" strokeDasharray="6 6" markerEnd="url(#def-aha)" />
      <text x="745" y="322" textAnchor="middle" fontSize="13" fill="#1ADE84">{l.feedback}</text>
      <line x1="915" y1="254" x2="960" y2="366" stroke="#1ADE84" strokeWidth="2" markerEnd="url(#def-ah)" />
      <rect x="840" y="370" width="320" height="70" rx="8" fill="#0F2A1E" stroke="#1ADE84" />
      <text x="1000" y="401" textAnchor="middle" fontSize="17" fontWeight="600" fill="#FFFFFF">{l.edge}</text>
      <text x="1000" y="423" textAnchor="middle" fontSize="13" fill="#9CA3AF">{l.edgeSub}</text>
      <rect x="330" y="370" width="440" height="70" rx="8" fill={BOX} stroke={LINE} />
      <text x="350" y="400" fontSize="15" fontWeight="600" fill="#FFFFFF">{l.updates}</text>
      <text x="350" y="422" fontSize="13" fill="#9CA3AF">{l.updatesSub}</text>
    </svg>
  );
}
