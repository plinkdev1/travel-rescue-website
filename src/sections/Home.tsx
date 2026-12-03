import { useEffect, useRef, useState } from "react";
import { brand } from "../brands";
import { contents, floating, heroSlides, img, kits, marquee, money, N_BRAND, reviews, social, statement, steps, type Kit } from "../content";
import { Icon } from "../ui/Icon";
import { Marquee, Modal, Pill, prefersReducedMotion, Reveal, RotatingBadge, RoundButton, useScrollProgress } from "../ui/kit";
import { useSite } from "./Chrome";

/** Move through `count` slides on a timer that pauses on hover and stops under reduced motion. */
function useCarousel(count: number, ms: number) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % count), ms);
    return () => window.clearInterval(t);
  }, [paused, count, ms]);
  return { i, go: (n: number) => setI(((n % count) + count) % count), paused, setPaused };
}

/* ── The hero's spinning offer badge ─────────────────────────────────────── */

function OfferBadge() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brand.offer.code);
      setCopied(true);
    } catch {
      setCopied(false); // clipboard blocked (opened from disk): the code stays visible to copy by hand
    }
  };
  return (
    <>
      <RotatingBadge
        text={brand.offer.badge}
        size={120}
        onClick={() => setOpen(true)}
        label={`${brand.offer.title} — see the offer`}
        center={<span className="display flex h-12 w-12 items-center justify-center rounded-full bg-accent text-[22px] leading-none text-accentInk shadow-lg">%</span>}
      />
      <Modal open={open} onClose={() => { setOpen(false); setCopied(false); }} label={brand.offer.title}>
        <div className="p-8 pt-12 text-center">
          <span className="display mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-[30px] text-accentInk">%</span>
          <p className="display mt-5 text-[28px] leading-tight">{brand.offer.title}</p>
          <p className="mt-3 text-sm text-muted">{brand.offer.body}</p>
          <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-ink/30 p-2 pl-5">
            <span className="mono text-lg tracking-widest">{brand.offer.code}</span>
            <Pill className="h-11 px-5" onClick={copy}>{copied ? "Copied" : "Copy code"}</Pill>
          </div>
          <Pill href="#/kits/comfort" variant="outline" arrow className="mt-3 w-full">Choose a kit</Pill>
        </div>
      </Modal>
    </>
  );
}

/* ── The cut-out the badge sits in ───────────────────────────────────────── */

/** Badge diameter, gap round it, and the radius of the soft corners where the cut meets the photo. */
const NOTCH = { badge: 120, gap: 4, fillet: 26 };

/**
 * A page-coloured cut-out in the top edge of the hero photo: a circle that keeps an even gap
 * round the badge, joined to the edge by two rounded inverted corners so the photo seems to
 * flow round it. The badge's centre sits on the photo's top edge.
 */
function BadgeNotch() {
  const R = NOTCH.badge / 2 + NOTCH.gap; // cut radius
  const r = NOTCH.fillet;
  const xf = Math.sqrt((R + r) ** 2 - r ** 2); // where each soft corner meets the edge
  const k = R / (R + r); // the two curves touch on the line between their centres
  const tx = xf * k, ty = r * k;
  const pad = 2; // overlap the photo's edge by a hair so no seam shows
  const d = [
    `M ${-xf - pad} ${-pad}`,
    `L ${-xf} ${-pad} L ${-xf} 0`,
    `A ${r} ${r} 0 0 1 ${-tx} ${ty}`,
    `A ${R} ${R} 0 0 0 ${tx} ${ty}`,
    `A ${r} ${r} 0 0 1 ${xf} 0`,
    `L ${xf} ${-pad} L ${xf + pad} ${-pad} Z`,
  ].join(" ");
  const w = 2 * (xf + pad);
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2"
      width={w}
      height={R + pad}
      viewBox={`${-xf - pad} ${-pad} ${w} ${R + pad}`}
      style={{ marginTop: -pad }}
    >
      <path d={d} style={{ fill: "var(--paper)" }} />
    </svg>
  );
}

/* ── Hero ────────────────────────────────────────────────────────────────── */

export function Hero() {
  const { i, go, setPaused } = useCarousel(heroSlides.length, 6500);
  const slide = heroSlides[i];
  return (
    <section className="site pt-6 sm:pt-8">
      <div className="mb-[76px] grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
        <h1 className="display rise text-[clamp(34px,5.4vw,76px)] uppercase leading-[0.95]">
          Lost your bags?
          <br />
          <span className="text-muted/70">Back on your feet.</span>
        </h1>
        <p className="rise max-w-sm justify-self-end text-[15px] leading-relaxed text-ink/80 md:text-right" style={{ animationDelay: "120ms" }}>
          A sealed, ready-packed kit — clothes, toiletries, a bag — at a café, hotel or locker near you, or delivered. Return it anywhere.
        </p>
      </div>
      <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <BadgeNotch />
        <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2">
          <OfferBadge />
        </div>
        <div className="relative h-[clamp(460px,72vh,760px)] overflow-hidden rounded-panel bg-night">
          {heroSlides.map((s, n) => (
            <img key={s.image} src={img(s.image)} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${n === i ? "kenburns opacity-100" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/0" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-6 sm:p-12 md:flex-row md:items-end md:justify-between">
            <div key={i} className="rise max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white backdrop-blur">{slide.eyebrow}</p>
              <p className="display text-[clamp(27px,5vw,72px)] uppercase leading-[0.95] text-white">{slide.title}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Pill href="#/kits/comfort" variant="solid" dark arrow>Find a kit</Pill>
                <Pill href="#/how-it-works" variant="outline" dark arrow>How it works</Pill>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="mr-2 flex gap-1.5" role="tablist" aria-label="Slides">
                {heroSlides.map((_, n) => (
                  <button key={n} type="button" role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`} onClick={() => go(n)} className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70"}`} />
                ))}
              </div>
              <RoundButton icon="left" label="Previous slide" tone="light" onClick={() => go(i - 1)} />
              <RoundButton icon="right" label="Next slide" tone="dark" onClick={() => go(i + 1)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Kit cards with a pop-up product, like a showroom ────────────────────── */

const TONE: Record<Kit["tone"], string> = {
  accent: "from-[color-mix(in_srgb,var(--accent)_92%,transparent)]",
  stone: "from-[rgba(110,106,100,.9)]",
  night: "from-[rgba(15,15,15,.88)]",
  cognac: "from-[rgba(112,66,32,.88)]",
};

export function KitCards() {
  const { quickView } = useSite();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="sheet -mt-2 pb-8 pt-16 sm:pt-20">
      <div className="site grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {kits.map((k, n) => {
          const shown = open === k.slug;
          return (
            <Reveal key={k.slug} delay={n * 90}>
              <article className="group relative h-[clamp(440px,46vw,580px)] overflow-hidden rounded-panel bg-night">
                <img src={img(k.cardImage)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] group-hover:scale-105" />
                <div className={`absolute inset-0 bg-gradient-to-b ${TONE[k.tone]} via-transparent via-45% to-black/30`} />
                <div className="relative p-7 sm:p-9">
                  <p className="mono text-xs uppercase tracking-widest text-white/80">{k.line}</p>
                  <h3 className="display mt-2 text-[clamp(26px,2.3vw,34px)] uppercase leading-none text-white xl:text-[clamp(22px,1.9vw,32px)]">{k.name.replace(" Kit", "")}</h3>
                </div>
                <div className={`absolute inset-x-5 bottom-5 rounded-[22px] bg-sheet p-5 shadow-2xl transition duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <img src={img(k.image, true)} alt="" className="h-16 w-16 shrink-0 rounded-xl bg-mist object-cover" />
                    <div className="flex-1">
                      <p className="font-semibold">{k.name}</p>
                      <p className="text-sm text-muted">{k.inside.length} items · sizes S–XL</p>
                      <p className="mt-2 font-semibold">{money(k.pricePerDay)} <span className="text-sm font-normal text-muted">/ day</span></p>
                    </div>
                    <RoundButton icon="eye" label={`Quick view ${k.name}`} tone="outline" size={40} onClick={() => quickView(k)} />
                  </div>
                  <a href={`#/kits/${k.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">See the kit <Icon name="arrowDR" size={14} /></a>
                </div>
                <RoundButton icon={shown ? "minus" : "plus"} label={shown ? `Hide ${k.name}` : `Show ${k.name}`} tone="light" onClick={() => setOpen(shown ? null : k.slug)} className="absolute bottom-6 right-6 z-10" />
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ── Kit shelf: product cards in a draggable row ─────────────────────────── */

export function KitShelf({ title = "Every kit, item by item" }: { title?: string }) {
  const { quickView, add } = useSite();
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [hover, setHover] = useState(false);
  const shelf = [...kits, ...kits.map((k) => ({ ...k, variant: true }))] as (Kit & { variant?: boolean })[];
  const update = () => {
    const t = track.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  };
  /** One card's width plus the gap: how far a step moves. */
  const step = () => {
    const t = track.current;
    const card = t?.firstElementChild as HTMLElement | null;
    return card ? card.offsetWidth + 16 : 300;
  };
  const scroll = (dir: number) => {
    const t = track.current;
    if (!t) return;
    // At the end, the next step goes back to the first card — the shelf loops.
    if (dir > 0 && t.scrollLeft + t.clientWidth > t.scrollWidth - 8) t.scrollTo({ left: 0, behavior: "smooth" });
    else t.scrollBy({ left: dir * step(), behavior: "smooth" });
  };
  // Advance on its own every few seconds; stop while the pointer or focus is on it.
  useEffect(() => {
    if (hover) return;
    const timer = window.setInterval(() => scroll(1), 4200);
    return () => window.clearInterval(timer);
  }, [hover]);
  return (
    <section className="bg-sheet py-16 sm:py-20">
      <div className="site">
        <div className="mb-10 flex items-end justify-between gap-4">
          <Reveal><h2 className="display text-[clamp(30px,4vw,56px)] leading-[1]">{title}</h2></Reveal>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous kits" disabled={edge.start} onClick={() => scroll(-1)} className="flex h-10 w-14 items-center justify-center rounded-full border border-line transition enabled:hover:bg-ink enabled:hover:text-white disabled:opacity-30"><Icon name="left" size={18} /></button>
            <button type="button" aria-label="Next kits" onClick={() => scroll(1)} className="flex h-10 w-14 items-center justify-center rounded-full bg-ink text-white transition hover:bg-accent"><Icon name="right" size={18} /></button>
          </div>
        </div>
        <div
          ref={track}
          onScroll={update}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={() => setHover(false)}
          className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-4"
        >
          {shelf.map((k, n) => (
            <article key={`${k.slug}-${n}`} className="group relative w-[82%] shrink-0 snap-start rounded-panel bg-mist p-6 text-center sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)]">
              <p className="text-[13px] text-muted">{k.variant ? "What's inside" : k.line}</p>
              <a href={`#/kits/${k.slug}`} className="mt-1 block font-semibold hover:underline">{k.name}</a>
              <p className="mt-1 font-semibold">{money(k.pricePerDay)} / day</p>
              <div className="relative my-4 aspect-square">
                <img src={img(k.variant ? k.gallery[1] : `${k.image}-cut`, true)} alt={k.name} loading="lazy" className={`h-full w-full rounded-2xl transition duration-700 group-hover:scale-[1.04] ${k.variant ? "object-cover" : "object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,.12)]"}`} />
                <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2 opacity-100 transition duration-300 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
                  <RoundButton icon="bag" label={`Add ${k.name}, size M, 2 days`} tone="dark" size={42} onClick={() => add({ slug: k.slug, size: "M", days: 2 })} />
                  <RoundButton icon="eye" label={`Quick view ${k.name}`} tone="dark" size={42} onClick={() => quickView(k)} />
                </div>
              </div>
              <span className="inline-flex rounded-md bg-accent px-2 py-0.5 text-xs font-semibold text-accentInk">{k.variant ? "Packed list" : k.slug === "comfort" ? "Most chosen" : k.slug === "luxury" ? "New · Tier four" : "Ready today"}</span>
              <div className="mt-4 flex justify-center gap-2">
                {k.sizes.map((s) => <span key={s} className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-sheet text-xs font-semibold">{s}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Dark band with images drifting around a headline ─────────────────────── */

const SPOTS = [
  { left: "6%", top: "8%", w: 190, speed: -90 },
  { left: "74%", top: "4%", w: 200, speed: -150 },
  { left: "3%", top: "62%", w: 210, speed: 60 },
  { left: "26%", top: "74%", w: 140, speed: -40 },
  { left: "82%", top: "60%", w: 210, speed: 110 },
  { left: "60%", top: "34%", w: 0, speed: 0 },
];

export function FloatingBand() {
  const { ref, progress } = useScrollProgress<HTMLElement>();
  return (
    <section ref={ref} className="relative overflow-hidden bg-night py-28 text-white sm:py-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_10%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_70%)]" />
      {floating.slice(0, 5).map((f, n) => {
        const s = SPOTS[n];
        return (
          <div key={f} className="absolute hidden overflow-hidden rounded-2xl shadow-2xl md:block" style={{ left: s.left, top: s.top, width: s.w, transform: `translateY(${(progress - 0.5) * s.speed}px)` }}>
            <img src={img(f, true)} alt="" loading="lazy" className="aspect-square w-full object-cover" />
          </div>
        );
      })}
      <div className="site relative z-10 max-w-3xl text-center md:text-left">
        <Reveal>
          <h2 className="display text-[clamp(34px,5vw,68px)] leading-[1.02]">Everything you lost, back in twenty minutes</h2>
        </Reveal>
        <Reveal delay={120} className="mt-8 flex flex-col items-center gap-6 md:flex-row md:items-start">
          <RotatingBadge text="• All kits • All sizes • All cities " size={110} dark />
          <p className="max-w-xl text-[17px] leading-relaxed text-white/75">Clothes in your size, new toiletries, a charger and a bag — packed, sealed and waiting near you. When your luggage turns up, reseal the kit and drop it at any rescue point.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Contents chips and a statement that fills in as you read ─────────────── */

export function Statement() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const words = statement.split(" ");
  const lit = Math.round(Math.min(1, Math.max(0, (progress - 0.15) / 0.5)) * words.length);
  return (
    <section className="sheet -mt-12 py-16 sm:py-24">
      <div className="site">
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 lg:justify-center">
          {contents.map((c, n) => (
            <Reveal key={c.label} delay={n * 50}>
              <div className="group flex w-[132px] shrink-0 flex-col items-center gap-3 overflow-hidden rounded-[22px] border border-line bg-sheet p-2.5 pb-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <img src={`./img/icons/${c.image}.webp`} alt="" loading="lazy" className="aspect-square w-full rounded-2xl object-cover transition duration-500 group-hover:scale-105" />
                <span className="text-sm font-medium">{c.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div ref={ref} className="mx-auto mt-16 max-w-5xl text-center">
          <p className="display text-[clamp(24px,3.4vw,46px)] leading-[1.15]">
            {words.map((w, n) => (
              <span key={n} className="transition-colors duration-300" style={{ color: prefersReducedMotion() || n < lit ? "var(--ink)" : "color-mix(in srgb, var(--ink) 22%, transparent)" }}>{w} </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Pickup / delivery promo cards ───────────────────────────────────────── */

export function PromoCards() {
  const cards = [
    { image: "partner-cafe", eyebrow: "Rescue points", title: "Pick it up around the corner", href: "#/cities", cta: "Find a point" },
    { image: "courier-hotel", eyebrow: "Delivery", title: "Or have it brought to you", href: "#/how-it-works", cta: "How delivery works" },
  ];
  return (
    <section className="bg-sheet pb-16 sm:pb-24">
      <div className="site grid gap-5 md:grid-cols-[1fr_0.8fr]">
        {cards.map((c, n) => (
          <Reveal key={c.title} delay={n * 120}>
            <a href={c.href} className="group relative block h-[clamp(420px,48vw,600px)] overflow-hidden rounded-panel">
              <img src={img(c.image)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/50" />
              <div className="relative p-8 sm:p-10">
                <p className="text-sm text-white/80">{c.eyebrow}</p>
                <p className="display mt-2 max-w-sm text-[clamp(28px,3vw,44px)] leading-[1.02] text-white">{c.title}</p>
              </div>
              <span className="absolute bottom-8 left-8 inline-flex h-12 items-center gap-2 rounded-full border border-white/70 px-6 text-[15px] font-semibold text-white transition duration-300 group-hover:bg-white group-hover:text-ink sm:left-10">
                {c.cta} <Icon name="arrowDR" size={16} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── How it works: full-bleed slider, thumbnails, a glass panel ──────────── */

export function StepsSlider() {
  const { i, go, setPaused } = useCarousel(steps.length, 7000);
  const s = steps[i];
  return (
    <section className="bg-sheet pb-4">
      <div className="site">
        <div className="relative h-[clamp(560px,80vh,780px)] overflow-hidden rounded-panel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {steps.map((st, n) => (
            <img key={st.image} src={img(st.image)} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/0 to-black/40" />
          <div className="relative flex items-start justify-between gap-6 p-6 sm:p-10">
            <p key={i} className="display rise max-w-md text-[clamp(30px,4vw,56px)] leading-[1] text-white">
              <span className="mono mb-3 block text-sm font-medium tracking-widest text-white/70">STEP {i + 1} / {steps.length}</span>
              {s.title}
            </p>
            <div className="hidden items-center gap-1 rounded-2xl bg-white/90 p-1.5 shadow-xl backdrop-blur md:flex">
              <button type="button" aria-label="Previous step" onClick={() => go(i - 1)} className="flex h-14 w-8 items-center justify-center text-ink"><Icon name="left" size={16} /></button>
              {steps.map((st, n) => (
                <button key={st.image} type="button" aria-label={`Step ${n + 1}`} onClick={() => go(n)} className={`overflow-hidden rounded-xl border-2 transition ${n === i ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={img(st.image, true)} alt="" className="h-14 w-14 object-cover" />
                </button>
              ))}
              <button type="button" aria-label="Next step" onClick={() => go(i + 1)} className="flex h-14 w-8 items-center justify-center text-ink"><Icon name="right" size={16} /></button>
            </div>
          </div>
          <div key={`p${i}`} className="glass-dark rise absolute inset-x-4 bottom-4 max-w-2xl rounded-[24px] p-6 text-white sm:inset-x-auto sm:bottom-8 sm:left-8 sm:p-8">
            <p className="text-[17px] leading-relaxed">{s.body}</p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-white/20 sm:grid-cols-4">
              {[["clock", "20 min", "median pickup"], ["seal", "Sealed", "checked each hop"], ["swap", "1-way", "return anywhere"], ["shield", "Protected", "refundable deposit"]].map(([icon, a, b]) => (
                <div key={a} className="border-l border-white/25 pl-3">
                  <Icon name={icon as "clock"} size={20} />
                  <p className="mt-2 text-sm font-semibold">{a}</p>
                  <p className="text-xs text-white/70">{b}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Pill href="#/how-it-works" variant="outline" dark arrow>The full journey</Pill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Choose your kit: a big word behind a product that changes ───────────── */

export function KitPickerBand() {
  const [i, setI] = useState(1);
  const k = kits[i];
  return (
    <section className="overflow-hidden bg-mist py-16 sm:py-24">
      <div className="site text-center">
        <Reveal>
          <h2 className="display mx-auto max-w-2xl text-[clamp(30px,4vw,56px)] leading-[1]">Choose the kit for your trip</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">Four kits, four sizes, listed item by item. Pick the one that gets you to tomorrow — or to the end of the week.</p>
        </Reveal>
        <div className="relative mt-10 flex min-h-[420px] items-center justify-center sm:min-h-[520px]">
          <p key={`w${i}`} className="display slide-word pointer-events-none absolute inset-x-0 top-[8%] select-none text-[clamp(64px,15vw,220px)] uppercase leading-none text-ink/[.13]" aria-hidden>{k.bigWord}</p>
          <img key={k.slug} src={img(`${k.image}-cut`)} alt={k.name} className="pop-in relative z-10 h-[clamp(300px,40vw,480px)] w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,.18)]" />
          <div className="absolute right-0 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-3" role="radiogroup" aria-label="Kit">
            {kits.map((kk, n) => (
              <button key={kk.slug} type="button" role="radio" aria-checked={n === i} aria-label={kk.name} onClick={() => setI(n)} className={`overflow-hidden rounded-full border-2 bg-sheet p-0.5 transition ${n === i ? "scale-110 border-ink" : "border-transparent opacity-70 hover:opacity-100"}`}>
                <img src={img(`${kk.image}-cut`, true)} alt="" className="h-11 w-11 rounded-full bg-mist object-contain p-1" />
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 divide-x divide-ink/15">
          {k.features.map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-2 px-3">
              <Icon name={f.icon} size={26} stroke={1.4} />
              <span className="text-sm">{f.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Pill href={`#/kits/${k.slug}`} arrow>See the {k.name}</Pill>
        </div>
      </div>
    </section>
  );
}

/* ── Reviews on a dark sheet ─────────────────────────────────────────────── */

export function Reviews() {
  const tones = ["bg-nightCard text-white", "bg-white text-ink", "bg-[#f2f2f2] text-ink"];
  return (
    <section className="sheet relative z-10 -mt-12 bg-night py-20 text-white sm:py-28" style={{ background: "var(--night)" }}>
      <div className="site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="display text-[clamp(30px,4vw,56px)] leading-[1]">Travellers we got back on their feet</h2>
          <p className="mt-4 text-white/70">Real moments from the first cities. Every rescue point, courier and kit is rated separately.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, n) => (
            <Reveal key={r.name} delay={(n % 3) * 90}>
              <figure className={`flex h-full flex-col rounded-[24px] p-7 transition duration-500 hover:-translate-y-1 ${tones[(n + Math.floor(n / 3)) % 3]}`}>
                <figcaption className="flex items-center gap-3">
                  <img src={`./img/avatar-${r.avatar}.webp`} alt="" className="h-12 w-12 rounded-full object-cover" />
                  <span>
                    <span className="block font-medium">{r.name}</span>
                    <span className="text-xs opacity-60">{r.place}</span>
                  </span>
                  <span className="ml-auto flex gap-0.5 text-accent" aria-label="5 out of 5">{[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" size={13} stroke={2} />)}</span>
                </figcaption>
                <blockquote className="mt-8 text-[17px] leading-relaxed">{r.text}</blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Social wall: tilted cards in an endless strip ───────────────────────── */

export function SocialWall() {
  const tilt = [-4, 0, 3, -2, 5, -3, 2];
  const row = (hidden: boolean) => (
    <div className="marquee-track flex shrink-0 gap-5 pr-5" aria-hidden={hidden} style={{ animationDuration: "70s" }}>
      {social.map((s, n) => (
        <div key={s} className="relative w-[240px] shrink-0 overflow-hidden rounded-[22px] transition duration-500 hover:rotate-0 hover:scale-[1.03] sm:w-[290px]" style={{ transform: `rotate(${tilt[n]}deg) translateY(${tilt[n] * 3}px)` }}>
          <img src={img(s, true)} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          <span className="absolute right-4 top-4 text-white"><Icon name="camera" size={22} /></span>
        </div>
      ))}
    </div>
  );
  return (
    <section className="overflow-hidden bg-night pb-24 text-white" style={{ background: "var(--night)" }}>
      <Reveal className="site text-center">
        <p className="display text-[15px]">Follow us · @{brand.handle}</p>
        <h2 className="display mt-3 text-[clamp(30px,4.4vw,60px)] leading-[1]">Rescued, and still travelling</h2>
        <div className="mt-4 flex justify-center gap-6 text-sm text-white/80">
          {["Instagram", "TikTok", "YouTube"].map((s) => <span key={s} className="inline-flex items-center gap-1">{s} <Icon name="arrowDR" size={13} /></span>)}
        </div>
      </Reveal>
      <div className="marquee mt-14 flex py-6">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

/* ── The home page, in order ─────────────────────────────────────────────── */

export function HomePage() {
  return (
    <>
      <Hero />
      <div className="mt-10 overflow-hidden pb-6"><Marquee items={marquee} /></div>
      <KitCards />
      <KitShelf />
      <FloatingBand />
      <Statement />
      <PromoCards />
      <StepsSlider />
      <div className="bg-sheet py-10"><Marquee items={[`${N_BRAND} kits`, "Sealed at the hub", "Checked at every handover"]} speed={55} reverse /></div>
      <KitPickerBand />
      <Reviews />
      <SocialWall />
    </>
  );
}

