import type { Brand } from "./types";

/** Travel Rescue — the white-label edition. Ink, warm paper and a signal orange. */
export const travelRescue: Brand = {
  id: "travel-rescue",
  name: "Travel Rescue",
  handle: "travelrescue",
  tagline: "Lost your bags? A ready-packed kit near you, in minutes.",
  logo: "lifebuoy",
  wordmarkCase: "as-is",
  colors: {
    paper: "#F1F0EC",
    sheet: "#FFFFFF",
    mist: "#ECEBE6",
    ink: "#141414",
    muted: "#6B6A66",
    line: "#E1DFD8",
    accent: "#FF5A1F",
    accentInk: "#FFFFFF",
    night: "#151515",
    nightCard: "#232323",
  },
  fonts: {
    googleQuery: "family=Archivo:wdth,wght@62..125,400..900&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@500",
    display: '"Archivo", system-ui, sans-serif',
    body: '"Inter Tight", system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
    displayStretch: "125%",
    displayWeight: 800,
  },
  offer: {
    badge: "• 10% off your first kit • Code RESCUE10 ",
    title: "10% off your first kit",
    body: "Use the code at checkout in the app. Valid on any kit, any size, in every city we serve — once per traveller.",
    code: "RESCUE10",
  },
  announcement: "Lost luggage? A kit in under 20 minutes — pickup or delivery",
  email: "hello@travelrescue.example",
};
