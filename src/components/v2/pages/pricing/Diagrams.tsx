const LINE_FILL: string[][] = [
  Array(8).fill("#1FC7FF"),
  [...Array(5).fill("#1FC7FF"), ...Array(3).fill("off")],
  Array(8).fill("#1ADE84"),
  Array(8).fill("#1ADE84"),
  Array(8).fill("off"),
  Array(8).fill("off"),
];

export function UseLinesDiagram({ ariaLabel, lineLabel }: { ariaLabel: string; lineLabel: (n: number) => string }) {
  return (
    <svg viewBox="0 0 990 300" width="100%" role="img" aria-label={ariaLabel}>
      {LINE_FILL.map((row, i) => {
        const y = 30 + i * 44;
        return (
          <g key={i}>
            <text x="0" y={y + 18} fill="#9CA3AF" fontSize="14">{lineLabel(i + 1)}</text>
            <rect x="70" y={y} width="900" height="26" rx="4" fill="#1F1F1F" />
            {row.map((c, j) => (
              <rect key={j} x={86 + j * 110} y={y + 5} width="90" height="16" rx="3" fill={c === "off" ? "#3F3F46" : c} opacity={c === "off" ? 0.6 : 1} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export function SaasDiagram(p: { region: string; picsellia: string; data: string; browser: string }) {
  return (
    <svg viewBox="0 0 300 210" width="100%" aria-hidden="true" fontSize="12">
      <path d="M98 80 a22 22 0 0 1 10 -42 a30 30 0 0 1 56 -8 a24 24 0 0 1 38 22 a20 20 0 0 1 -4 28 z" fill="none" stroke="#171717" strokeWidth="1.5" />
      <text x="148" y="68" textAnchor="middle" fill="#171717">{p.region}</text>
      <rect x="110" y="104" width="84.8" height="26" rx="4" fill="#1ADE84" />
      <text x="120" y="121" fill="#171717">{p.picsellia}</text>
      <rect x="110" y="136" width="84.8" height="26" rx="4" fill="#F3F4F6" />
      <text x="120" y="153" fill="#171717">{p.data}</text>
      <text x="150" y="196" textAnchor="middle" fill="#6B7280" fontSize="11">{p.browser}</text>
    </svg>
  );
}

export function DedicatedDiagram(p: { site: string; picsellia: string; storage: string; gpus: string; data: string }) {
  return (
    <svg viewBox="0 0 300 210" width="100%" aria-hidden="true" fontSize="12">
      <rect x="30" y="70" width="240" height="120" rx="6" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="42" y="92" fill="#D1D5DB">{p.site}</text>
      <rect x="46" y="104" width="84.8" height="26" rx="4" fill="#1ADE84" />
      <text x="56" y="121" fill="#171717">{p.picsellia}</text>
      <rect x="46" y="136" width="70.4" height="26" rx="4" fill="#F3F4F6" />
      <text x="56" y="153" fill="#171717">{p.storage}</text>
      <rect x="140" y="136" width="48.8" height="26" rx="4" fill="#F3F4F6" />
      <text x="150" y="153" fill="#171717">{p.gpus}</text>
      <rect x="140" y="104" width="84.8" height="26" rx="4" fill="#F3F4F6" />
      <text x="150" y="121" fill="#171717">{p.data}</text>
    </svg>
  );
}
