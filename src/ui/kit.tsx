import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon, type IconName } from "./Icon";

/** Is the visitor asking for less motion? */
export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// (Used for the big movements only: parallax, scroll-driven colour and slide timers.
// The marquees and spinning badges keep running, slower — see index.css.)

/** Pill link or button. `href` makes it a link. */
export function Pill({
  children, href, onClick, variant = "solid", arrow = false, className = "", dark = false, type = "button",
}: {
  children: React.ReactNode; href?: string; onClick?: () => void; variant?: "solid" | "outline" | "accent" | "ghost"; arrow?: boolean; className?: string; dark?: boolean; type?: "button" | "submit";
}) {
  const styles = {
    solid: dark ? "bg-white text-ink hover:bg-white/85" : "bg-ink text-white hover:bg-ink/85",
    outline: dark ? "border border-white/60 text-white hover:bg-white hover:text-ink" : "border border-ink/80 text-ink hover:bg-ink hover:text-white",
    accent: "bg-accent text-accentInk hover:brightness-110",
    ghost: dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/5",
  }[variant];
  const cls = `group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition duration-300 ${styles} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow ? (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
          <Icon name="arrowDR" size={16} stroke={2} />
        </span>
      ) : null}
    </>
  );
  return href ? <a href={href} className={cls}>{inner}</a> : <button type={type} onClick={onClick} className={cls}>{inner}</button>;
}

/** A 44px round icon button. */
export function RoundButton({ icon, label, onClick, tone = "light", className = "", size = 44 }: { icon: IconName; label: string; onClick?: () => void; tone?: "light" | "dark" | "outline" | "glass"; className?: string; size?: number }) {
  const styles = {
    light: "bg-white text-ink hover:bg-ink hover:text-white shadow-[0_6px_20px_rgba(0,0,0,.08)]",
    dark: "bg-ink text-white hover:bg-accent hover:text-accentInk",
    outline: "border border-ink/20 bg-transparent text-ink hover:bg-ink hover:text-white",
    glass: "bg-white/20 text-white backdrop-blur-md hover:bg-white hover:text-ink",
  }[tone];
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} style={{ width: size, height: size }} className={`inline-flex shrink-0 items-center justify-center rounded-full transition duration-300 ${styles} ${className}`}>
      <Icon name={icon} size={Math.round(size * 0.42)} stroke={1.8} />
    </button>
  );
}

/** Rise and fade in once, when scrolled into view. */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: keyof JSX.IntrinsicElements }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return setShown(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const El = Tag as React.ElementType;
  return (
    <El ref={ref} className={`reveal ${shown ? "reveal-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </El>
  );
}

/** Endless horizontal text, outlined or filled. */
export function Marquee({ items, outline = true, speed = 40, className = "", reverse = false }: { items: string[]; outline?: boolean; speed?: number; className?: string; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <div className="marquee-track flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden} style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-10">
          <span className={`display whitespace-nowrap text-[clamp(44px,7vw,104px)] leading-none ${outline ? "text-outline" : "text-ink/15"}`}>{t}</span>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink/15 text-ink/25"><Icon name="seal" size={26} stroke={1.6} /></span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee flex overflow-hidden ${className}`}>
      {row(false)}
      {row(true)}
    </div>
  );
}

/** Text running round a circle, turning slowly. */
export function RotatingBadge({ text, size = 120, dark = false, className = "", center, onClick, label }: { text: string; size?: number; dark?: boolean; className?: string; center?: React.ReactNode; onClick?: () => void; label?: string }) {
  const id = React.useId().replace(/:/g, "");
  const ring = (
    <>
      <svg viewBox="0 0 120 120" className="spin-slow badge-spin h-full w-full">
        <defs>
          <path id={id} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className={`mono uppercase ${dark ? "fill-white" : "fill-ink"}`} style={{ fontSize: 10 }}>
          {/* Stretch the text to exactly one turn of the circle (2πr ≈ 276). */}
          <textPath href={`#${id}`} textLength="272" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 m-auto flex items-center justify-center">
        {center ?? (
          <span className={`flex h-11 w-11 items-center justify-center rounded-full border ${dark ? "border-white/50" : "border-ink/40"}`}>
            <span className={`h-5 w-5 rounded-full border border-dashed ${dark ? "border-white/60" : "border-ink/50"}`} />
          </span>
        )}
      </div>
    </>
  );
  // A badge that carries an offer is a button: it spins faster under the pointer and opens the offer.
  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-label={label ?? text} className={`badge-button group relative rounded-full transition-transform duration-500 hover:scale-105 ${className}`} style={{ width: size, height: size }}>
        {ring}
      </button>
    );
  }
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }} aria-hidden>
      {ring}
    </div>
  );
}

/** Keep keyboard focus inside a container while it is open, and close it on Escape. */
function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,textarea,select,[tabindex]:not([tabindex="-1"])') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const list = focusables();
        if (list.length === 0) return;
        const first = list[0], last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      before?.focus();
    };
  }, [open, onClose]);
  return ref;
}

/** A centered dialog over a dimmed page. */
export function Modal({ open, onClose, label, children, wide = false }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode; wide?: boolean }) {
  const ref = useDialog(open, onClose);
  if (!open) return null;
  // Rendered on <body>, so a transformed parent (a spinning badge, a card) cannot trap it.
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 fade-in" onMouseDown={(e) => e.target === e.currentTarget && onClose()} style={{ background: "rgba(10,10,10,.55)" }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={label} className={`pop-in relative max-h-[92vh] w-full overflow-y-auto rounded-[28px] bg-sheet shadow-2xl ${wide ? "max-w-5xl" : "max-w-md"}`}>
        <RoundButton icon="close" label="Close" onClick={onClose} className="absolute right-4 top-4 z-10" size={40} />
        {children}
      </div>
    </div>,
    document.body,
  );
}

/** A panel sliding in from the left. */
export function Drawer({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode }) {
  const ref = useDialog(open, onClose);
  return createPortal(
    <div className={`fixed inset-0 z-[70] transition ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={label} className={`absolute inset-y-3 left-3 flex w-[min(520px,calc(100%-24px))] flex-col rounded-[28px] bg-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${open ? "translate-x-0" : "-translate-x-[110%]"}`}>
        {open ? children : null}
      </div>
    </div>,
    document.body,
  );
}

/** How far through a section the page is scrolled: 0 entering at the bottom, 1 leaving at the top. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setProgress(Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);
  return { ref, progress };
}

/** Section heading pieces. */
export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2 text-sm font-semibold ${dark ? "text-white" : "text-ink"}`}>
      <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}><Icon name="plus" size={12} stroke={2.4} /></span>
      {children}
    </p>
  );
}
