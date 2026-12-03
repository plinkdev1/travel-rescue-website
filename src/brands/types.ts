/**
 * Everything that makes one edition of the website different from another.
 * A new white-label client adds one file like `travelRescue.ts` and builds with
 * `VITE_BRAND=<id>` — no component changes.
 */
export type Brand = {
  id: "travel-rescue" | "rebound";
  name: string;
  /** Lowercase handle used in the social wall ("@travelrescue"). */
  handle: string;
  /** One line under the logo in the footer. */
  tagline: string;
  /** Which logo component draws the mark (see ui/Logo.tsx). */
  logo: "lifebuoy" | "dots";
  /** The wordmark is set in the display face; `lowercase` follows the brand rules. */
  wordmarkCase: "lowercase" | "as-is";
  colors: {
    /** Page background. */
    paper: string;
    /** Raised sheets and cards. */
    sheet: string;
    /** Product cards and quiet surfaces. */
    mist: string;
    ink: string;
    muted: string;
    line: string;
    /** The one accent: announcement bar, focus, small tags. */
    accent: string;
    accentInk: string;
    /** Dark sheets (reviews, social wall). */
    night: string;
    nightCard: string;
  };
  fonts: {
    /** Google Fonts CSS2 query (family=…&family=…). */
    googleQuery: string;
    display: string;
    body: string;
    mono: string;
    /** CSS font-stretch applied to display text (wide faces). */
    displayStretch: string;
    displayWeight: number;
  };
  announcement: string;
  /** The offer on the hero's spinning badge. */
  offer: { badge: string; title: string; body: string; code: string };
  email: string;
};
