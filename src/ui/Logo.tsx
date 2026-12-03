import { brand } from "../brands";

/**
 * The brand mark and wordmark. Travel Rescue: a lifebuoy ring of four segments —
 * help, in any direction. Rebound: the brand-kit dot trail in its badge.
 */
export function Mark({ size = 30, inverse = false }: { size?: number; inverse?: boolean }) {
  if (brand.logo === "dots") {
    const badge = inverse ? "#FFFFFF" : "var(--accent)";
    const dots = inverse ? "var(--accent)" : "#FFFFFF";
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="50" fill={badge} />
        <g fill={dots}>
          <circle cx="63.24" cy="39.71" r="12.94" />
          <circle cx="33.82" cy="35.29" r="5.88" />
          <circle cx="29.41" cy="48.82" r="7.06" />
          <circle cx="38.24" cy="60.59" r="5.88" />
          <circle cx="51.18" cy="65.88" r="5" />
        </g>
      </svg>
    );
  }
  const ink = inverse ? "#FFFFFF" : "var(--ink)";
  // Four arcs of a ring with gaps; two in the accent, two in ink.
  const arc = (start: number, color: string) => {
    const r = 36, cx = 50, cy = 50, a0 = ((start + 8) * Math.PI) / 180, a1 = ((start + 82) * Math.PI) / 180;
    return <path d={`M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`} stroke={color} strokeWidth="16" fill="none" strokeLinecap="butt" />;
  };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      {arc(-90, "var(--accent)")}
      {arc(0, ink)}
      {arc(90, "var(--accent)")}
      {arc(180, ink)}
    </svg>
  );
}

export function Wordmark({ inverse = false, size = "md" }: { inverse?: boolean; size?: "md" | "lg" }) {
  const text = brand.wordmarkCase === "lowercase" ? brand.name.toLowerCase() : brand.name;
  return (
    <span className="inline-flex items-center gap-2.5" aria-label={brand.id === "rebound" ? "Rebound" : brand.name}>
      <Mark size={size === "lg" ? 40 : 26} inverse={inverse} />
      <span className={`display whitespace-nowrap leading-none tracking-tight ${size === "lg" ? "text-[21px] min-[400px]:text-[30px]" : brand.id === "rebound" ? "text-[19px] sm:text-[22px]" : "text-[13px] min-[400px]:text-[15px] sm:text-[21px]"} ${inverse ? "text-white" : "text-ink"} ${brand.id === "rebound" ? "" : "uppercase"}`} style={brand.id === "rebound" ? { letterSpacing: "-0.04em" } : { letterSpacing: "-0.02em" }}>
        {text}
      </span>
    </span>
  );
}
