type Node = { title: string; rows: [string, string][] };

export type LineageDiagramProps = {
  aria: string;
  layers: string[];
  edges: Record<"inherits" | "contains" | "trains" | "exports" | "serves" | "predicts", string>;
  loop: string;
  nodes: Record<
    "data" | "datasetVersion" | "asset" | "experiment" | "modelVersion" | "deployment" | "predictedAsset",
    Node
  >;
};

const LAYOUT: { key: keyof LineageDiagramProps["nodes"]; x: number; y: number; hl?: boolean }[] = [
  { key: "data", x: 30, y: 90, hl: true },
  { key: "datasetVersion", x: 330, y: 90 },
  { key: "asset", x: 330, y: 250, hl: true },
  { key: "experiment", x: 630, y: 90 },
  { key: "modelVersion", x: 630, y: 280 },
  { key: "deployment", x: 930, y: 90 },
  { key: "predictedAsset", x: 930, y: 250, hl: true },
];

function Box({ x, y, node, hl }: { x: number; y: number; node: Node; hl?: boolean }) {
  const h = 48 + node.rows.length * 28;
  return (
    <g>
      <rect x={x} y={y} width={240} height={h} className="fill-white stroke-ink-800" strokeWidth={1.5} />
      <rect x={x} y={y} width={240} height={36} className="fill-ink-800" />
      <text x={x + 14} y={y + 23} fontSize={14} fontWeight={500} className="fill-white">
        {node.title}
      </text>
      {hl && <rect x={x + 6} y={y + 44} width={228} height={24} className="fill-accent" fillOpacity={0.22} />}
      {node.rows.map(([k, v], i) => (
        <g key={k} fontSize={12.5}>
          <text x={x + 14} y={y + 61 + i * 28} className="fill-grey-500">
            {k}
          </text>
          <text x={x + 226} y={y + 61 + i * 28} textAnchor="end" className="fill-ink-800">
            {v}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function LineageDiagram({ aria, layers, edges, loop, nodes }: LineageDiagramProps) {
  const edge = "fill-none stroke-ink-800";
  const lbl = "fill-grey-600";
  return (
    <svg viewBox="0 0 1200 600" role="img" aria-label={aria} className="block h-auto w-full min-w-[900px]">
      <defs>
        <marker id="dm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" className="fill-ink-800" />
        </marker>
        <marker id="dm-arrA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" className="fill-accent" />
        </marker>
      </defs>
      {layers.map((l, i) => (
        <g key={l}>
          <text x={30 + i * 300} y={48} fontSize={14} fontWeight={600} className="fill-grey-700">
            {l}
          </text>
          <line x1={30 + i * 300} y1={60} x2={270 + i * 300} y2={60} className="stroke-grey-300" />
        </g>
      ))}
      <g strokeWidth={1.5} markerEnd="url(#dm-arr)">
        <path d="M270 170 C 300 170, 300 300, 326 300" className={edge} />
        <path d="M450 178 L 450 246" className={edge} />
        <path d="M570 130 L 626 130" className={edge} />
        <path d="M750 206 L 750 276" className={edge} />
        <path d="M870 330 C 900 330, 900 130, 926 130" className={edge} />
        <path d="M1050 178 L 1050 246" className={edge} />
      </g>
      <g fontSize={11.5} className={lbl}>
        <text x={290} y={278} textAnchor="end">{edges.inherits}</text>
        <text x={488} y={216} textAnchor="middle">{edges.contains}</text>
        <text x={598} y={120} textAnchor="middle">{edges.trains}</text>
        <text x={788} y={246} textAnchor="middle">{edges.exports}</text>
        <text x={908} y={222}>{edges.serves}</text>
        <text x={1090} y={216} textAnchor="middle">{edges.predicts}</text>
      </g>
      <path
        d="M1050 382 L 1050 560 L 150 560 L 150 254"
        className="fill-none stroke-accent"
        strokeWidth={2.5}
        strokeDasharray="8 6"
        markerEnd="url(#dm-arrA)"
      />
      <rect x={420} y={546} width={360} height={28} className="fill-paper-100" />
      <text x={600} y={565} textAnchor="middle" fontSize={13} className="fill-ink-800">
        {loop}
      </text>
      {LAYOUT.map((n) => (
        <Box key={n.key} x={n.x} y={n.y} node={nodes[n.key]} hl={n.hl} />
      ))}
    </svg>
  );
}
