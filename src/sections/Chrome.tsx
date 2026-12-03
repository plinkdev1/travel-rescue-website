import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { brand } from "../brands";
import { cities, footerColumns, img, kits, money, nav, N_BRAND, type Kit } from "../content";
import { Icon } from "../ui/Icon";
import { Wordmark } from "../ui/Logo";
import { Drawer, Modal, Pill, RoundButton } from "../ui/kit";

/* ── Site state: the booking bag and the quick view ──────────────────────── */

type BagLine = { slug: Kit["slug"]; size: string; days: number };
type Site = {
  bag: BagLine[];
  add: (line: BagLine) => void;
  remove: (index: number) => void;
  openBag: () => void;
  quickView: (kit: Kit) => void;
};
const SiteContext = createContext<Site | null>(null);
export const useSite = () => {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite outside SiteProvider");
  return site;
};

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [viewing, setViewing] = useState<Kit | null>(null);
  const value = useMemo<Site>(
    () => ({
      bag,
      add: (line) => {
        setBag((b) => [...b, line]);
        setViewing(null);
        setBagOpen(true);
      },
      remove: (i) => setBag((b) => b.filter((_, j) => j !== i)),
      openBag: () => setBagOpen(true),
      quickView: setViewing,
    }),
    [bag],
  );
  return (
    <SiteContext.Provider value={value}>
      {children}
      <BagDrawer open={bagOpen} onClose={() => setBagOpen(false)} />
      <QuickView kit={viewing} onClose={() => setViewing(null)} />
    </SiteContext.Provider>
  );
}

/* ── Announcement bar ────────────────────────────────────────────────────── */

export function Announcement() {
  return (
    <div className="bg-accent text-accentInk">
      <div className="site flex h-10 items-center justify-between gap-4 text-[13px] font-medium">
        <span className="hidden items-center gap-1.5 sm:flex"><Icon name="clock" size={15} /> Open 24/7</span>
        <p className="truncate text-center">{brand.announcement}</p>
        <span className="hidden items-center gap-1.5 sm:flex"><Icon name="globe" size={15} /> EN · EUR €</span>
      </div>
    </div>
  );
}

/* ── Header ──────────────────────────────────────────────────────────────── */

export function Header() {
  const { bag, openBag } = useSite();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide while scrolling down, come back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 240 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 z-50 transition-transform duration-500 ${hidden ? "-translate-y-full" : ""}`}>
        <div className={`rounded-t-[28px] border-b transition-colors duration-300 ${scrolled ? "border-line bg-paper/90 backdrop-blur-xl" : "border-transparent bg-paper"}`}>
          <div className="site grid h-[64px] grid-cols-[auto_1fr_auto] items-center gap-2 sm:h-[72px] sm:grid-cols-[1fr_auto_1fr] sm:gap-0">
            <div>
              <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-ink text-sm font-semibold transition hover:bg-ink hover:text-paper sm:w-auto sm:px-4">
                <Icon name="menu" size={18} stroke={1.8} />
                <span className="hidden sm:inline">Menu</span>
              </button>
            </div>
            <a href="#/" aria-label={`${N_BRAND} home`} className="justify-self-center"><Wordmark /></a>
            <div className="flex items-center justify-end gap-0.5 sm:gap-2">
              <button type="button" aria-label="Search" onClick={() => setSearch(true)} className="inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-ink/5 sm:h-10 sm:w-10"><Icon name="search" size={21} /></button>
              <a href="#/account" aria-label="Sign in" className="hidden h-10 w-10 items-center justify-center rounded-full transition hover:bg-ink/5 sm:inline-flex"><Icon name="user" size={21} /></a>
              <button type="button" aria-label={`Your booking, ${bag.length} kit${bag.length === 1 ? "" : "s"}`} onClick={openBag} className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full transition hover:bg-ink/5">
                <Icon name="bag" size={21} />
                {bag.length > 0 ? <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-accentInk">{bag.length}</span> : null}
              </button>
            </div>
          </div>
        </div>
      </header>
      <MenuDrawer open={menu} onClose={() => setMenu(false)} />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}

function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [kitsOpen, setKitsOpen] = useState(false);
  return (
    <Drawer open={open} onClose={onClose} label="Menu">
      <div className="flex items-center justify-between border-b border-line px-8 py-6">
        <p className="display text-[34px] leading-none">Menu</p>
        <RoundButton icon="close" label="Close menu" onClick={onClose} />
      </div>
      <nav className="flex-1 overflow-y-auto px-8 py-2">
        {nav.map((item, i) => (
          <div key={item.href} className="border-b border-line" style={{ animation: `rise .6s ${80 + i * 45}ms both cubic-bezier(.2,.8,.2,1)` }}>
            {item.label === "Kits" ? (
              <>
                <button type="button" onClick={() => setKitsOpen((v) => !v)} aria-expanded={kitsOpen} className="display flex w-full items-center justify-between py-4 text-left text-[22px] transition hover:text-accent">
                  Kits <Icon name={kitsOpen ? "minus" : "plus"} size={20} />
                </button>
                <div className={`grid overflow-hidden transition-all duration-500 ${kitsOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}>
                  <div className="min-h-0 space-y-2">
                    {kits.map((k) => (
                      <a key={k.slug} href={`#/kits/${k.slug}`} onClick={onClose} className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-mist">
                        <img src={img(k.image, true)} alt="" className="h-14 w-14 rounded-xl bg-mist object-cover" />
                        <span>
                          <span className="block font-semibold">{k.name}</span>
                          <span className="text-sm text-muted">from {money(k.pricePerDay)} a day</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <a href={item.href} onClick={onClose} className="display block py-4 text-[22px] transition hover:translate-x-1 hover:text-accent">{item.label}</a>
            )}
          </div>
        ))}
      </nav>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-8 py-5 text-sm">
        <span className="flex items-center gap-4"><span className="flex items-center gap-1.5"><Icon name="globe" size={16} /> English</span><span className="flex items-center gap-1.5"><Icon name="pin" size={16} /> Portugal · EUR €</span></span>
        <a href={`mailto:${brand.email}`} className="font-semibold underline-offset-4 hover:underline">{brand.email}</a>
      </div>
    </Drawer>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const all = Object.values(cities).flat();
  const query = q.trim().toLowerCase();
  const cityHits = query ? all.filter((c) => c.name.toLowerCase().includes(query)) : all.filter((c) => c.status === "live");
  const kitHits = query ? kits.filter((k) => (k.name + k.blurb + k.inside.join(" ")).toLowerCase().includes(query)) : kits;
  return (
    <Modal open={open} onClose={onClose} label="Search" wide>
      <div className="p-6 sm:p-10">
        <label className="flex items-center gap-3 border-b-2 border-ink pb-3">
          <Icon name="search" size={26} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="City or kit…" className="display w-full bg-transparent min-w-0 pr-12 text-[clamp(18px,3vw,34px)] outline-none sm:pr-0 placeholder:text-muted/60" aria-label="Search" />
        </label>
        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="mono mb-3 text-xs uppercase tracking-widest text-muted">Cities</p>
            {cityHits.length === 0 ? <p className="text-muted">No city matches “{q}”. <a href="#/cities" onClick={onClose} className="font-semibold text-ink underline">See where we are</a></p> : null}
            <ul className="space-y-1">
              {cityHits.slice(0, 8).map((c) => (
                <li key={c.name}>
                  <a href="#/cities" onClick={onClose} className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-mist">
                    <span className="flex items-center gap-2 font-semibold"><Icon name="pin" size={17} /> {c.name}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${c.status === "live" ? "bg-accent text-accentInk" : "bg-mist text-muted"}`}>{c.status === "live" ? "Live" : "Soon"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono mb-3 text-xs uppercase tracking-widest text-muted">Kits</p>
            <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              {kitHits.map((k) => (
                <a key={k.slug} href={`#/kits/${k.slug}`} onClick={onClose} className="group rounded-2xl bg-mist p-3 transition hover:-translate-y-0.5">
                  <img src={img(k.image, true)} alt={k.name} className="aspect-square w-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <p className="mt-2 font-semibold">{k.name}</p>
                  <p className="text-sm text-muted">{money(k.pricePerDay)} / day</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

/* ── Booking bag ─────────────────────────────────────────────────────────── */

function BagDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { bag, remove } = useSite();
  const lines = bag.map((l) => ({ ...l, kit: kits.find((k) => k.slug === l.slug)! }));
  const rental = lines.reduce((s, l) => s + l.kit.pricePerDay * l.days, 0);
  const deposit = lines.reduce((s, l) => s + l.kit.deposit, 0);
  return (
    <Drawer open={open} onClose={onClose} label="Your booking">
      <div className="flex items-center justify-between border-b border-line px-8 py-6">
        <p className="display text-[30px] leading-none">Your booking</p>
        <RoundButton icon="close" label="Close" onClick={onClose} />
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-8 py-6">
        {lines.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mist"><Icon name="bag" size={28} /></span>
            <p className="display text-xl">Nothing booked yet</p>
            <p className="max-w-xs text-sm text-muted">Pick a kit and a size — we will find the nearest rescue point.</p>
            <Pill href="#/kits/comfort" arrow onClick={onClose}>Browse kits</Pill>
          </div>
        ) : (
          lines.map((l, i) => (
            <div key={i} className="flex gap-4 rounded-2xl bg-mist p-3">
              <img src={img(l.kit.image, true)} alt="" className="h-20 w-20 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{l.kit.name}</p>
                <p className="text-sm text-muted">Size {l.size} · {l.days} day{l.days > 1 ? "s" : ""}</p>
                <p className="mt-1 font-semibold">{money(l.kit.pricePerDay * l.days)}</p>
              </div>
              <button type="button" onClick={() => remove(i)} className="self-start text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline">Remove</button>
            </div>
          ))
        )}
      </div>
      {lines.length > 0 ? (
        <div className="space-y-3 border-t border-line px-8 py-6">
          <div className="flex justify-between text-sm"><span className="text-muted">Rental</span><span className="font-semibold">{money(rental)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-muted">Refundable deposit</span><span className="font-semibold">{money(deposit)}</span></div>
          <Pill variant="accent" className="w-full" arrow href="#/how-it-works">Choose pickup or delivery</Pill>
          <p className="text-center text-xs text-muted">Demo site — booking continues in the {N_BRAND} app.</p>
        </div>
      ) : null}
    </Drawer>
  );
}

/* ── Quick view ──────────────────────────────────────────────────────────── */

export function KitPicker({ kit, onBook, compact = false }: { kit: Kit; onBook: (size: string, days: number) => void; compact?: boolean }) {
  const [size, setSize] = useState("M");
  const [days, setDays] = useState(2);
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-semibold">Size: <span className="font-normal text-muted">{size}</span></p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
          {kit.sizes.map((s) => (
            <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => setSize(s)} className={`h-12 min-w-12 rounded-2xl border px-4 text-sm font-semibold transition ${size === s ? "border-ink bg-ink text-white" : "border-line bg-sheet hover:border-ink"}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className={`flex gap-3 ${compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row"}`}>
        <div className="inline-flex h-14 shrink-0 items-center justify-between gap-1 rounded-full bg-mist p-1.5 sm:w-48" aria-label="Days">
          <button type="button" aria-label="One day fewer" onClick={() => setDays((d) => Math.max(1, d - 1))} className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-sheet"><Icon name="minus" size={18} /></button>
          <span className="flex h-11 min-w-[72px] items-center justify-center whitespace-nowrap rounded-full bg-sheet px-3 text-sm font-semibold">{days} day{days > 1 ? "s" : ""}</span>
          <button type="button" aria-label="One day more" onClick={() => setDays((d) => Math.min(14, d + 1))} className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-sheet"><Icon name="plus" size={18} /></button>
        </div>
        <Pill className="h-14 w-full shrink-0 sm:w-auto sm:flex-1" onClick={() => onBook(size, days)}>Book · {money(kit.pricePerDay * days)}</Pill>
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-line px-4 py-3 text-sm">
        <span><span className="font-semibold">Ready near you</span><br /><span className="text-muted">Usually within 20 minutes</span></span>
        <a href="#/cities" className="rounded-full bg-mist px-3 py-1.5 text-xs font-semibold transition hover:bg-ink hover:text-white">Check your city</a>
      </div>
    </div>
  );
}

function QuickView({ kit, onClose }: { kit: Kit | null; onClose: () => void }) {
  const { add } = useSite();
  const [shot, setShot] = useState(0);
  useEffect(() => setShot(0), [kit]);
  return (
    <Modal open={kit !== null} onClose={onClose} label={kit?.name ?? "Kit"} wide>
      {kit ? (
        <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-[22px] bg-mist">
              <img key={shot} src={img(kit.gallery[shot])} alt={kit.name} className="fade-in aspect-square w-full object-cover" />
            </div>
            <div className="mt-3 flex gap-2">
              {kit.gallery.map((g, i) => (
                <button key={g} type="button" aria-label={`Picture ${i + 1}`} onClick={() => setShot(i)} className={`overflow-hidden rounded-xl border-2 transition ${shot === i ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={img(g, true)} alt="" className="h-16 w-16 object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="pt-2">
            <p className="mono text-xs uppercase tracking-widest text-muted">{kit.line}</p>
            <h2 className="display mt-2 text-[clamp(28px,3.5vw,40px)] leading-[1.02]">{kit.name}</h2>
            <p className="mt-3 text-muted">{kit.blurb}</p>
            <p className="mt-4 text-2xl font-semibold">{money(kit.pricePerDay)} <span className="text-base font-normal text-muted">/ day · {money(kit.deposit)} refundable deposit</span></p>
            <ul className="my-6 grid grid-cols-2 gap-2 text-sm">
              {kit.inside.map((x) => (
                <li key={x} className="flex items-start gap-2"><span className="mt-0.5 text-accent"><Icon name="check" size={16} stroke={2.2} /></span>{x}</li>
              ))}
            </ul>
            <KitPicker kit={kit} onBook={(size, days) => add({ slug: kit.slug, size, days })} compact />
            <a href={`#/kits/${kit.slug}`} onClick={onClose} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">Full details <Icon name="arrowDR" size={15} /></a>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}

/* ── Newsletter modal ────────────────────────────────────────────────────── */

const SEEN = `${brand.id}-newsletter-seen`;

export function NewsletterModal() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState("");
  const close = useCallback(() => {
    setOpen(false);
    try { localStorage.setItem(SEEN, "1"); } catch { /* private mode */ }
  }, []);
  useEffect(() => {
    try { if (localStorage.getItem(SEEN)) return; } catch { /* private mode */ }
    if (navigator.webdriver) return; // automated screenshots should not be covered by it
    const t = window.setTimeout(() => setOpen(true), 20000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Modal open={open} onClose={close} label="Newsletter">
      <img src={img("social-barcelona", true)} alt="" className="h-52 w-full rounded-t-[28px] object-cover object-[center_30%]" />
      <div className="p-8 text-center">
        {done ? (
          <>
            <p className="display text-2xl">You are on the list</p>
            <p className="mt-2 text-sm text-muted">Travel tips and new cities, once a month. Nothing else.</p>
            <Pill className="mt-6 w-full" onClick={close}>Back to the site</Pill>
          </>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setDone(true); }}>
            <p className="display text-2xl">Travel light, travel sure</p>
            <p className="mt-2 text-sm text-muted">New cities, travel tips and 10% off your first kit.</p>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" aria-label="E-mail" className="mt-6 h-14 w-full rounded-2xl border border-line px-5 outline-none transition focus:border-ink" />
            <Pill type="submit" className="mt-3 h-14 w-full"><span className="inline-flex items-center gap-2"><Icon name="mail" size={18} /> Subscribe</span></Pill>
            <p className="mt-4 text-xs leading-relaxed text-muted">By subscribing you agree to receive our e-mails. Unsubscribe at any time.</p>
          </form>
        )}
      </div>
    </Modal>
  );
}

/* ── Back to top ─────────────────────────────────────────────────────────── */

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // On a phone it only appears while scrolling back up, so it never sits on top of what is
    // being read; on larger screens it stays once the first screen is passed.
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const far = y > window.innerHeight * 1.5;
      const phone = window.innerWidth < 640;
      setShow((prev) => far && (!phone || y < last - 4 || (prev && y <= last)));
      if (Math.abs(y - last) > 4) last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })} className={`fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center sm:bottom-6 sm:left-6 sm:right-auto sm:h-12 sm:w-12 justify-center rounded-full border-2 border-white bg-ink text-white shadow-xl transition duration-500 hover:-translate-y-1 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <Icon name="up" size={20} stroke={2} />
    </button>
  );
}

/* ── Footer ──────────────────────────────────────────────────────────────── */

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <footer className="bg-mist">
      <div className="site grid gap-12 py-16 lg:grid-cols-[1.1fr_1.6fr] lg:gap-0">
        <div className="min-w-0 lg:border-r lg:border-ink/10 lg:pr-16">
          <Wordmark size="lg" />
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/80">{brand.tagline} Sealed, clean kits at cafés, hotels and lockers — or delivered to you — and returned anywhere.</p>
          <p className="display mt-10 text-[28px]">Get in touch</p>
          <p className="mt-2 text-[15px] text-ink/70">New cities, travel tips and partner news — once a month.</p>
          <form onSubmit={(e) => { e.preventDefault(); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setSent(true); }} className="mt-5 flex h-14 max-w-md items-center rounded-full bg-sheet pl-6 pr-2 shadow-sm">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={sent ? "Thank you — you're on the list" : "Email"} aria-label="Email" className="flex-1 bg-transparent outline-none" />
            <button type="submit" aria-label="Subscribe" className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-ink transition hover:rotate-90 hover:bg-ink hover:text-white">
              {sent ? <Icon name="check" size={16} stroke={2.4} /> : <span className="h-2 w-2 rounded-full bg-current" />}
            </button>
          </form>
          <div className="mt-6 flex flex-wrap gap-2 text-ink/80">
            {["Instagram", "TikTok", "YouTube", "LinkedIn"].map((s) => <span key={s} className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[13px] font-semibold transition hover:border-ink hover:bg-ink hover:text-white">{s}</span>)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:pl-16">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="mb-5 text-[17px] font-semibold">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map(([label, href]) => (
                  <li key={label}><a href={href} className="group inline-flex items-center gap-2 text-[15px] text-ink/80 transition hover:text-ink"><span className="h-1.5 w-0 rounded-full bg-ink transition-all duration-300 group-hover:w-1.5" />{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="site">
        <div className="flex flex-col gap-6 border-t border-ink/10 pb-24 pt-7 lg:flex-row lg:pb-7 lg:items-center lg:justify-between">
          <RegionPicker />
          <div className="flex flex-col gap-2 text-[13px] text-ink/60 lg:items-center">
            <span>© 2026 {N_BRAND} · A proof of concept — sample content and figures.</span>
            <span className="flex flex-wrap gap-x-4 gap-y-1">
              {[["Privacy", "#/legal/privacy"], ["Terms", "#/legal/terms"], ["Cookies", "#/legal/cookies"], ["Contact", "#/contact"]].map(([l, h]) => (
                <a key={l} href={h} className="underline-offset-4 transition hover:text-ink hover:underline">{l}</a>
              ))}
            </span>
          </div>
          <PaymentMarks />
        </div>
      </div>
    </footer>
  );
}

/* ── Footer bottom bar pieces ────────────────────────────────────────────── */

/**
 * The ways to pay, as a matched row of tiles. Names only, set in one type: the card schemes
 * and wallets license their artwork to merchants that actually accept them, and payments in
 * this proof of concept are simulated. Swap in the official marks once a provider is live.
 */
const PAY: { name: string; cls: string; text: string }[] = [
  { name: "Visa", text: "VISA", cls: "italic tracking-[0.06em]" },
  { name: "Mastercard", text: "mastercard", cls: "lowercase tracking-tight" },
  { name: "American Express", text: "AMEX", cls: "tracking-[0.12em]" },
  { name: "Apple Pay", text: "Apple Pay", cls: "tracking-tight" },
  { name: "Google Pay", text: "Google Pay", cls: "tracking-tight" },
  { name: "PayPal", text: "PayPal", cls: "italic" },
  { name: "MB WAY", text: "MB WAY", cls: "tracking-[0.04em]" },
];

function PaymentMarks() {
  return (
    <div className="flex flex-col gap-2 lg:items-end">
      <span className="flex items-center gap-1.5 text-[12px] font-semibold text-ink/60"><Icon name="lock" size={14} stroke={2} /> Secure checkout in the app</span>
      <ul className="flex flex-wrap gap-1.5" aria-label="Ways to pay">
        {PAY.map((p) => (
          <li key={p.name} title={p.name} className={`flex h-[30px] min-w-[50px] items-center justify-center rounded-[6px] border border-ink/10 bg-sheet px-2.5 text-[11px] font-extrabold text-ink shadow-[0_1px_2px_rgba(0,0,0,.05)] ${p.cls}`}>
            <span aria-label={p.name}>{p.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Where we operate and the currency prices are shown in — opens the list of live cities. */
function RegionPicker() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", off); document.removeEventListener("keydown", esc); };
  }, [open]);
  const live = Object.values(cities).flat().filter((c) => c.status === "live");
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)} className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-sheet pl-4 pr-3 text-[14px] font-semibold transition hover:border-ink/40">
        <Icon name="globe" size={16} /> Portugal · EUR €
        <span className={`transition-transform duration-300 ${open ? "rotate-90" : "-rotate-90"}`}><Icon name="right" size={14} stroke={2} /></span>
      </button>
      <div className={`absolute bottom-[calc(100%+10px)] left-0 z-30 w-[280px] origin-bottom-left rounded-[20px] bg-sheet p-5 shadow-2xl ring-1 ring-ink/5 transition duration-300 ${open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
        <p className="text-[13px] font-semibold">Live in {live.length} cities</p>
        <p className="mt-1 text-[12px] text-muted">Prices are shown in euros everywhere at launch.</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px]">
          {live.slice(0, 10).map((c) => <li key={c.name} className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{c.name}</li>)}
        </ul>
        <a href="#/cities" onClick={() => setOpen(false)} className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold underline-offset-4 hover:underline">Every city <Icon name="arrowDR" size={13} /></a>
      </div>
    </div>
  );
}
