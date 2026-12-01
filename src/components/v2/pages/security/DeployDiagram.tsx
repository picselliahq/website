type Labels = Record<"eu" | "picsellia" | "data" | "browser" | "control" | "infra" | "storage" | "gpus" | "registry" | "plant" | "offline" | "media", string>;

const cloud = (dx: number) =>
  `M${98 + dx} 80 a22 22 0 0 1 10 -42 a30 30 0 0 1 56 -8 a24 24 0 0 1 38 22 a20 20 0 0 1 -4 28 z`;

function Box({ x, y, w, label, accent }: { x: number; y: number; w: number; label: string; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={4} className={accent ? "fill-accent" : "fill-paper-100"} />
      <text x={x + 10} y={y + 17} className="fill-ink-800 text-[11px] font-medium">{label}</text>
    </g>
  );
}

export default function DeployDiagram({ kind, l }: { kind: 0 | 1 | 2 | 3; l: Labels }) {
  const frame = "fill-none stroke-ink-800 stroke-[1.5]";
  const small = "fill-grey-500 text-[11px]";
  return (
    <svg viewBox="0 0 300 210" width="100%" aria-hidden="true" className="block">
      {kind === 0 && (
        <>
          <path d={cloud(0)} className={frame} />
          <text x={148} y={68} textAnchor="middle" className={small}>{l.eu}</text>
          <Box x={110} y={104} w={84.8} label={l.picsellia} accent />
          <Box x={110} y={136} w={84.8} label={l.data} />
          <text x={150} y={196} textAnchor="middle" className={small}>{l.browser}</text>
        </>
      )}
      {kind === 1 && (
        <>
          <path d={cloud(-84)} className={frame} />
          <text x={64} y={68} textAnchor="middle" className={small}>{l.eu}</text>
          <Box x={10} y={110} w={113.6} label={l.control} accent />
          <rect x={140} y={70} width={150} height={120} rx={6} className={frame} />
          <text x={152} y={92} className={small}>{l.infra}</text>
          <Box x={152} y={104} w={70.4} label={l.storage} />
          <Box x={152} y={136} w={48.8} label={l.gpus} />
          <Box x={208} y={136} w={77.6} label={l.registry} />
          <path d="M118 123 H140" className="fill-none stroke-grey-500 stroke-[1.5] [stroke-dasharray:3_3]" />
        </>
      )}
      {kind === 2 && (
        <>
          <rect x={30} y={70} width={240} height={120} rx={6} className={frame} />
          <text x={42} y={92} className={small}>{l.plant}</text>
          <Box x={46} y={104} w={84.8} label={l.picsellia} accent />
          <Box x={46} y={136} w={70.4} label={l.storage} />
          <Box x={140} y={136} w={48.8} label={l.gpus} />
          <Box x={140} y={104} w={84.8} label={l.data} />
        </>
      )}
      {kind === 3 && (
        <>
          <rect x={30} y={70} width={200} height={120} rx={6} className={frame} />
          <text x={42} y={92} className={small}>{l.offline}</text>
          <Box x={46} y={104} w={84.8} label={l.picsellia} accent />
          <Box x={46} y={136} w={84.8} label={l.data} />
          <path d="M232 130 H268" className="fill-none stroke-grey-500 stroke-[1.5]" />
          <path d="M262 116 L276 144 M276 116 L262 144" className="fill-none stroke-live stroke-[1.5]" />
          <rect x={160} y={138} width={40} height={28} rx={3} className={frame} />
          <text x={180} y={200} textAnchor="middle" className={small}>{l.media}</text>
        </>
      )}
    </svg>
  );
}
