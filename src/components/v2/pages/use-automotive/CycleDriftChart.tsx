const PTS = [192,165,169,195,205,192,183,198,216,207,175,160,179,206,209,191,186,202,211,192,164,165,195,217,207,187,186,202,202,179,162,178,211,221,200,180,185,195,185,158,149,170,192,182,148,128,136,145,131,109,112,136,145,119,84,75,91,97,80,65];
const D = PTS.map((y, i) => `${i ? "L" : "M"} ${60 + i * 17} ${y}`).join(" ");

export default function CycleDriftChart({ aria, band, raised }: { aria: string; band: string; raised: string }) {
  return (
    <svg viewBox="0 0 1100 340" className="block w-full min-w-[640px]" role="img" aria-label={aria}>
      <rect x="60" y="156" width="1003" height="72" fill="rgba(31,199,255,0.10)" />
      <text x="66" y="148" fontSize="13" fill="#1FC7FF">{band}</text>
      <rect x="808" y="20" width="255" height="290" fill="rgba(245,158,11,0.10)" />
      <line x1="808" y1="20" x2="808" y2="310" stroke="#F59E0B" strokeDasharray="5 5" />
      <rect x="558" y="30" width="240" height="34" rx="4" fill="#F59E0B" />
      <text x="678" y="52" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0A0A0A">{raised}</text>
      <path d={D} fill="none" stroke="#171717" strokeWidth="2.5" />
      <line x1="60" y1="310" x2="1063" y2="310" stroke="#D1D5DB" />
      <text x="60" y="332" fontSize="13" fill="#6B7280">06:00</text>
      <text x="1063" y="332" textAnchor="end" fontSize="13" fill="#6B7280">14:00</text>
      <text x="50" y="259" textAnchor="end" fontSize="13" fill="#6B7280">55 s</text>
      <text x="50" y="169" textAnchor="end" fontSize="13" fill="#6B7280">65 s</text>
      <text x="50" y="79" textAnchor="end" fontSize="13" fill="#6B7280">75 s</text>
    </svg>
  );
}
