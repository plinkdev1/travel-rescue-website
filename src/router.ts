import { useEffect, useState } from "react";

/**
 * Hash routing (`#/kits/comfort`), so the built site works from any folder —
 * opened from disk for review, or served from any static host — without
 * server rewrites.
 */
export function useRoute(): string[] {
  const read = () => window.location.hash.replace(/^#\/?/, "").split("?")[0].split("/").filter(Boolean);
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const onHash = () => {
      setParts(read());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return parts;
}
