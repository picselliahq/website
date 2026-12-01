import Image from "next/image";

type Pop = { label?: string; x: number; y: number; w: number; h: number; delay: number };
type Tile = { src: string; pops?: Pop[]; fixed?: Pop };

/** Decorative hero mosaic: drifting image grid with detection boxes popping in (reduced-motion safe via pcs-* utilities). */
export default function HomeMosaic({ labels }: { labels: Record<string, string> }) {
  const tiles: Tile[] = [
    { src: "img-20" },
    { src: "img-30" },
    { src: "img-26", pops: [{ label: labels.bottle, x: 50, y: 40, w: 12, h: 42, delay: 0 }] },
    { src: "img-44", pops: [{ label: labels.aircraft, x: 1, y: 55, w: 78, h: 42, delay: 1.1 }] },
    { src: "img-25" },
    { src: "img-13" },
    { src: "img-4" },
    { src: "img-9" },
    { src: "img-6", pops: [{ label: labels.car_body, x: 0, y: 28, w: 64, h: 50, delay: 2.2 }] },
    { src: "img-3" },
    { src: "img-40", fixed: { label: labels.blade_crack, x: 20, y: 38, w: 28, h: 40, delay: 0 } },
    { src: "img-16" },
    { src: "img-39" },
    { src: "img-45" },
    {
      src: "img-29",
      pops: [
        { label: labels.pet_bottle, x: 30, y: 18, w: 34, h: 70, delay: 3.3 },
        { label: labels.metal_can, x: 77, y: 56, w: 22, h: 34, delay: 3.7 },
      ],
    },
    { src: "img-14", pops: [{ label: labels.harvester, x: 62, y: 30, w: 29, h: 44, delay: 4.4 }] },
    {
      src: "img-33",
      pops: [
        { label: labels.car_body, x: 1, y: 44, w: 41, h: 33, delay: 5.5 },
        { x: 67, y: 44, w: 33, h: 33, delay: 5.9 },
      ],
    },
    { src: "img-12", pops: [{ label: labels.tower, x: 45, y: 12, w: 18, h: 72, delay: 6.6 }] },
    { src: "img-28" },
    { src: "img-23" },
    { src: "img-41" },
    { src: "img-7" },
    { src: "img-17" },
    { src: "img-6" },
    { src: "img-3" },
    { src: "img-13" },
    { src: "img-4" },
    { src: "img-30" },
    { src: "img-29" },
    { src: "img-44" },
  ];

  const box = (p: Pop, i: number, animated: boolean) => (
    <span
      key={i}
      className={`absolute box-border border-[1.5px] border-accent ${animated ? "pcs-pop" : ""}`}
      style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%`, animationDelay: animated ? `${p.delay}s` : undefined }}
    >
      {p.label && (
        <span className="absolute -top-[18px] left-[-1.5px] whitespace-nowrap bg-accent px-[5px] py-0.5 text-[10px] font-medium text-ink-800">
          {p.label}
        </span>
      )}
    </span>
  );

  return (
    <>
      <div aria-hidden="true" className="pcs-mosaic absolute -top-9 left-[-3%] grid w-[106%] grid-cols-3 gap-1.5 md:grid-cols-6">
        {tiles.map((t, i) => (
          <div key={`${t.src}-${i}`} className="relative aspect-[4/3] overflow-hidden bg-[#0d0d0d]">
            <Image
              src={`/v2/img/${t.src}.webp`}
              alt=""
              fill
              priority={i < 12}
              sizes="(min-width: 768px) 18vw, 36vw"
              className="object-cover opacity-60 grayscale"
            />
            {t.fixed && box(t.fixed, 99, false)}
            {t.pops?.map((p, j) => box(p, j, true))}
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,23,23,0.85)_0%,rgba(23,23,23,0.35)_60%,rgba(23,23,23,0.2)_100%)]"
      />
    </>
  );
}
