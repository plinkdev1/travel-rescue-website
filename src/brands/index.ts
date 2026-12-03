import { rebound } from "./rebound";
import { travelRescue } from "./travelRescue";
import type { Brand } from "./types";

const BRANDS: Record<string, Brand> = { "travel-rescue": travelRescue, rebound };

/** The edition this build is for: `VITE_BRAND=rebound npm run build`. */
export const brand: Brand = BRANDS[import.meta.env.VITE_BRAND ?? "travel-rescue"] ?? travelRescue;

/** Put the brand's colours and fonts on the page, before the first paint. */
export function applyBrand(b: Brand = brand): void {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(b.colors)) root.style.setProperty(`--${key}`, value);
  root.style.setProperty("--font-display", b.fonts.display);
  root.style.setProperty("--font-body", b.fonts.body);
  root.style.setProperty("--font-mono", b.fonts.mono);
  root.style.setProperty("--display-stretch", b.fonts.displayStretch);
  root.style.setProperty("--display-weight", String(b.fonts.displayWeight));
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?${b.fonts.googleQuery}&display=swap`;
  document.head.appendChild(link);
  document.title = `${b.name === "rebound" ? "Rebound" : b.name} — ${b.tagline}`;
}
