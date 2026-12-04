/** Cleared customer logos in public/v2/img, with their intrinsic ratio and handoff display width. */
export const LOGOS = {
  unilever: { src: "/v2/img/unilever.svg", alt: "Unilever", ratio: 180 / 39, width: 118 },
  schaeffler: { src: "/v2/img/schaeffler.svg", alt: "Schaeffler", ratio: 614.5 / 68, width: 140 },
  rte: { src: "/v2/img/rte.svg", alt: "RTE", ratio: 1, width: 40 },
  sgs: { src: "/v2/img/sgs.svg", alt: "SGS", ratio: 1032.36 / 481.77, width: 66 },
  maneva: { src: "/v2/img/maneva.svg", alt: "Maneva", ratio: 200 / 48, width: 120 },
  shinkei: { src: "/v2/img/shinkei.svg", alt: "Shinkei", ratio: 1068 / 244, width: 132 },
  "pellenc-st": { src: "/v2/img/pellenc-st.svg", alt: "Pellenc ST", ratio: 330.7 / 86.5, width: 116 },
  valvan: { src: "/v2/img/valvan.svg", alt: "Valvan", ratio: 216 / 40, width: 112 },
  cdds: { src: "/v2/img/cdds.svg", alt: "CDDS", ratio: 379.39 / 93.55, width: 100 },
  galloo: { src: "/v2/img/galloo.webp", alt: "Galloo", ratio: 1280 / 325, width: 107 },
  altaroad: { src: "/v2/img/altaroad.webp", alt: "Altaroad", ratio: 215 / 52, width: 162 },
  ficha: { src: "/v2/img/ficha.webp", alt: "Ficha", ratio: 227 / 83, width: 102 },
} as const;

export type LogoName = keyof typeof LOGOS;

/** Order used by the home logo wall. */
export const HOME_LOGOS: LogoName[] = ["unilever", "schaeffler", "rte", "sgs", "maneva", "shinkei", "pellenc-st", "valvan", "cdds"];

/** Order used by the customers page wall. */
export const ALL_LOGOS: LogoName[] = [
  "unilever", "schaeffler", "rte", "sgs", "maneva", "shinkei",
  "pellenc-st", "valvan", "galloo", "altaroad", "ficha", "cdds",
];
