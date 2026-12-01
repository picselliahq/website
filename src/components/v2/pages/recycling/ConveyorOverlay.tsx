/** Conveyor diagram drawn over the recycling hero image. */
const TICKS = Array.from({ length: 27 }, (_, i) => 40 + i * 40);

type Shape = { kind: "circle" | "tri" | "box"; x: number; flag?: "use" | "accent" };

const SHAPES: Shape[] = [
  { kind: "circle", x: 70 },
  { kind: "box", x: 170 },
  { kind: "tri", x: 270 },
  { kind: "box", x: 370, flag: "use" },
  { kind: "circle", x: 470 },
  { kind: "tri", x: 570 },
  { kind: "box", x: 670 },
  { kind: "circle", x: 770, flag: "accent" },
  { kind: "tri", x: 870 },
  { kind: "box", x: 970 },
  { kind: "circle", x: 1070 },
];

export default function ConveyorOverlay({
  label,
  battery,
  pet,
}: {
  label: string;
  battery: string;
  pet: string;
}) {
  const flagText: Record<"use" | "accent", string> = { use: battery, accent: pet };
  const flagWidth: Record<"use" | "accent", number> = { use: 83, accent: 101 };
  return (
    <svg viewBox="0 0 1140 220" width="100%" role="img" aria-label={label} className="block">
      <rect x="20" y="150" width="1100" height="26" rx="13" className="fill-ink-750 stroke-ink-line-2" />
      {TICKS.map((x) => (
        <line key={x} x1={x} y1="150" x2={x - 10} y2="176" className="stroke-[#2A2A2A]" />
      ))}
      {SHAPES.map((s) => {
        const stroke = s.flag === "use" ? "stroke-use" : "stroke-grey-500";
        const common = `fill-none stroke-2 ${stroke}`;
        return (
          <g key={s.x}>
            {s.kind === "circle" && <circle cx={s.x} cy="118" r="24" className={common} />}
            {s.kind === "box" && <rect x={s.x - 26} y="98" width="52" height="40" rx="3" className={common} />}
            {s.kind === "tri" && <path d={`M${s.x} 92 L${s.x + 28} 140 L${s.x - 28} 140 Z`} className={common} />}
            {s.flag && (
              <>
                <rect
                  x={s.x - 40}
                  y="78"
                  width="80"
                  height="80"
                  className={`fill-none stroke-2 ${s.flag === "use" ? "stroke-use" : "stroke-accent"}`}
                />
                <rect
                  x={s.x - 40}
                  y="48"
                  width={flagWidth[s.flag]}
                  height="28"
                  className={s.flag === "use" ? "fill-use" : "fill-accent"}
                />
                <text x={s.x - 30} y="67" className="fill-ink-900 text-[15px] font-semibold">
                  {flagText[s.flag]}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
