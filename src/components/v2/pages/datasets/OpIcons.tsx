import type { ReactNode } from "react";

const svgProps = { viewBox: "0 0 280 150", width: "100%", "aria-hidden": true, className: "block" } as const;
const ink = "#171717";
const green = "#1ADE84";

export const OP_ICONS: ReactNode[] = [
  <svg key="fork" {...svgProps}>
    <line x1="20" y1="60" x2="250" y2="60" fill="none" stroke={ink} strokeWidth="2" />
    <path d="M120 60 C160 60 160 120 200 120 L250 120" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="5 5" />
    <circle cx="60" cy="60" r="8" fill="#FFFFFF" stroke={ink} strokeWidth="2" />
    <circle cx="120" cy="60" r="8" fill="#FFFFFF" stroke={ink} strokeWidth="2" />
    <circle cx="200" cy="60" r="8" fill="#FFFFFF" stroke={ink} strokeWidth="2" />
    <circle cx="200" cy="120" r="8" fill={green} stroke={ink} strokeWidth="2" />
  </svg>,
  <svg key="copy" {...svgProps}>
    <rect x="20" y="30" width="80" height="100" rx="4" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="180" y="30" width="80" height="100" rx="4" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="34" y="46" width="16" height="16" fill={ink} />
    <rect x="58" y="46" width="16" height="16" fill={ink} />
    <rect x="34" y="72" width="16" height="16" fill={ink} />
    <rect x="58" y="72" width="16" height="16" fill={green} />
    <rect x="194" y="46" width="16" height="16" fill={ink} />
    <rect x="218" y="46" width="16" height="16" fill={ink} />
    <rect x="194" y="72" width="16" height="16" fill={green} />
    <path d="M110 80 H170 M160 72 L170 80 L160 88" fill="none" stroke={ink} strokeWidth="2" />
  </svg>,
  <svg key="import" {...svgProps}>
    <path d="M30 110 L50 40 L95 30 L115 80 L80 120 Z" fill="none" stroke={ink} strokeWidth="2" />
    <path d="M130 75 H160 M152 67 L160 75 L152 83" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="180" y="30" width="85" height="90" fill="none" stroke={green} strokeWidth="2.5" />
  </svg>,
  <svg key="lock" {...svgProps}>
    <rect x="60" y="40" width="150" height="90" rx="4" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="70" y="30" width="150" height="90" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="2" />
    <rect x="128" y="66" width="36" height="30" rx="3" fill={ink} />
    <path d="M134 66 V58 a12 12 0 0 1 24 0 V66" fill="none" stroke={ink} strokeWidth="2" />
  </svg>,
  <svg key="transfer" {...svgProps}>
    <path d="M20 50 h40 l10 12 h50 v68 h-100 z" fill="none" stroke={ink} strokeWidth="2" />
    <path d="M160 50 h40 l10 12 h50 v68 h-100 z" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="50" y="80" width="40" height="30" fill="#E7E5E4" stroke={ink} strokeWidth="1.5" />
    <rect x="190" y="80" width="40" height="30" fill={green} stroke={ink} strokeWidth="1.5" />
    <path d="M100 95 H180" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="4 4" />
  </svg>,
  <svg key="split" {...svgProps}>
    <rect x="20" y="40" width="170" height="28" fill={ink} />
    <rect x="190" y="40" width="50" height="28" fill="#78716C" />
    <rect x="240" y="40" width="25" height="28" fill={green} />
    <text x="24" y="90" fontSize="13" fill="#57534E">train</text>
    <text x="192" y="90" fontSize="13" fill="#57534E">val</text>
    <text x="236" y="90" fontSize="13" fill="#57534E">test</text>
    {[
      { x: 20, l: "COCO" },
      { x: 82, l: "YOLO" },
      { x: 144, l: "VOC" },
      { x: 206, l: "masks" },
    ].map((p) => (
      <g key={p.l}>
        <rect x={p.x} y="106" width="56" height="24" rx="12" fill="none" stroke="#A8A29E" />
        <text x={p.x + 28} y="122" textAnchor="middle" fontSize="12" fill={ink}>{p.l}</text>
      </g>
    ))}
  </svg>,
];
