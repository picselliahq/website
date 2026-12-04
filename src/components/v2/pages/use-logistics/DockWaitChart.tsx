const WIDTHS = [163, 134, 305, 475, 111, 201, 89, 245];
const OVER = [false, false, true, true, false, false, false, true];

export default function DockWaitChart({ aria, docks, formatValue }: { aria: string; docks: string[]; formatValue: string[] }) {
  return (
    <svg viewBox="0 0 680 330" width="100%" role="img" aria-label={aria} className="block font-sans">
      <line x1="303" y1="6" x2="303" y2="326" stroke="#F59E0B" strokeDasharray="4 4" />
      {docks.map((d, i) => {
        const y = 14 + i * 40;
        return (
          <g key={d}>
            <text x="0" y={y + 14} fontSize="14" fill="#4B5563">{d}</text>
            <rect x="80" y={y} width={WIDTHS[i]} height="20" rx="3" fill={OVER[i] ? "#F59E0B" : "#9CA3AF"} />
            <text x={90 + WIDTHS[i]} y={y + 15} fontSize="14" fontWeight="600" fill="#171717">{formatValue[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}
