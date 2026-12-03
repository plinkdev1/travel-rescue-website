/** @type {import('tailwindcss').Config} */
// Colours come from the brand file (src/brands/*) as CSS variables, so one build
// config serves every edition.
// `<alpha-value>` lets opacity modifiers (text-ink/70) work with variable colours.
const v = (name) => `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: v("paper"), sheet: v("sheet"), mist: v("mist"), ink: v("ink"), muted: v("muted"),
        line: v("line"), accent: v("accent"), accentInk: v("accentInk"), night: v("night"), nightCard: v("nightCard"),
      },
      fontFamily: { body: "var(--font-body)", display: "var(--font-display)", mono: "var(--font-mono)" },
      borderRadius: { panel: "28px", sheet: "48px" },
      maxWidth: { site: "1320px" },
    },
  },
  plugins: [],
};
