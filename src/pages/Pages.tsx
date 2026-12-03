import { useEffect, useState } from "react";
import { brand } from "../brands";
import { cities, faqs, img, kits, money, N_BRAND, partnerTypes, promises, steps } from "../content";
import { KitShelf } from "../sections/Home";
import { KitPicker, useSite } from "../sections/Chrome";
import { Icon } from "../ui/Icon";
import { Eyebrow, Marquee, Pill, Reveal } from "../ui/kit";

/** The rounded image banner every inner page opens with. */
function PageHero({ image, title, body, position = "center" }: { image: string; title: string; body: string; position?: string }) {
  return (
    <section className="site pt-6">
      <div className="relative h-[clamp(320px,52vh,520px)] overflow-hidden rounded-panel">
        <img src={img(image)} alt="" className="kenburns absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute bottom-0 p-8 sm:p-12">
          <h1 className="display rise text-[clamp(40px,6vw,88px)] leading-[0.95] text-white">{title}</h1>
          <p className="rise mt-4 max-w-xl text-[16px] text-white/85" style={{ animationDelay: "120ms" }}>{body}</p>
        </div>
      </div>
    </section>
  );
}

function PromiseRow() {
  return (
    <section className="border-t border-line bg-sheet">
      <div className="site grid sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p, n) => (
          <Reveal key={p.title} delay={n * 70} className={`py-10 sm:px-8 ${n > 0 ? "lg:border-l lg:border-line" : ""}`}>
            <Icon name={p.icon} size={28} stroke={1.4} />
            <p className="display mt-5 text-[20px] leading-tight">{p.title}</p>
            <p className="mt-2 text-sm text-ink/70">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Kit ─────────────────────────────────────────────────────────────────── */

export function KitPage({ slug }: { slug: string }) {
  const kit = kits.find((k) => k.slug === slug) ?? kits[1];
  const { add } = useSite();
  const [tab, setTab] = useState(0);
  const [stuck, setStuck] = useState(false);
  useEffect(() => setTab(0), [kit.slug]);
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const spec = kit.specs[tab];
  return (
    <>
      <section className="site grid gap-10 pt-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="grid grid-cols-2 gap-3">
          {kit.gallery.map((g, n) => (
            <div key={g} className={`overflow-hidden rounded-panel bg-mist ${n === 2 ? "col-span-2" : ""}`}>
              <img src={img(g)} alt={`${kit.name}, picture ${n + 1}`} className={`w-full transition duration-700 hover:scale-[1.03] ${n === 2 ? "aspect-[16/10] object-cover" : "aspect-square object-cover"}`} />
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="mono text-xs uppercase tracking-widest text-muted">{kit.line}</p>
          <h1 className="display mt-3 text-[clamp(36px,4.6vw,64px)] leading-[0.98]">{kit.name}</h1>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-ink/75">{kit.long}</p>
          <p className="mt-6 text-2xl font-semibold">{money(kit.pricePerDay)} <span className="text-base font-normal text-muted">a day</span></p>
          <p className="mt-1 text-sm text-muted"><span className="underline">Refundable deposit</span> of {money(kit.deposit)}, released on return.</p>
          <p className="mt-4 flex items-center gap-2 text-sm"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Ready at 12 rescue points in Lisbon right now</p>
          <hr className="my-6 border-line" />
          <KitPicker kit={kit} onBook={(size, days) => add({ slug: kit.slug, size, days })} />
        </div>
      </section>

      <section className="mt-20 bg-mist py-16 sm:py-24">
        <div className="site grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal><h2 className="display text-[clamp(30px,4vw,54px)] leading-[1]">What you get</h2></Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist">
              {kit.specs.map((s, n) => (
                <button key={s.tab} type="button" role="tab" aria-selected={tab === n} onClick={() => setTab(n)} className={`h-11 rounded-full border px-5 text-sm font-semibold transition ${tab === n ? "border-ink bg-ink text-white" : "border-line bg-sheet hover:border-ink"}`}>{s.tab}</button>
              ))}
            </div>
            <h3 key={`h${tab}`} className="display fade-in mt-8 text-[24px]">{spec.tab}</h3>
            <div key={tab} className="mt-5 grid gap-3 sm:grid-cols-2">
              {spec.items.map((it, n) => (
                <div key={it.title} className="pop-in rounded-[20px] bg-sheet p-6" style={{ animationDelay: `${n * 60}ms` }}>
                  <p className="text-sm text-muted">{it.title}</p>
                  <p className="mt-1.5 text-[16px] leading-snug">{it.body}</p>
                </div>
              ))}
            </div>
          </div>
          <Reveal className="relative overflow-hidden rounded-panel">
            <img src={img("seal-macro")} alt="A numbered tamper-evident seal on a kit's zip" className="h-full min-h-[420px] w-full object-cover" />
            <div className="glass absolute left-5 top-5 max-w-[210px] rounded-2xl p-4 text-white">
              <p className="font-semibold">Numbered seal</p>
              <p className="mt-1 text-xs text-white/85">Checked against our records at every handover.</p>
            </div>
            <div className="glass absolute bottom-5 right-5 max-w-[210px] rounded-2xl p-4 text-white">
              <p className="font-semibold">Packed at the hub</p>
              <p className="mt-1 text-xs text-white/85">Laundered, inspected and sealed by trained staff.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden bg-sheet py-20">
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-x-0 opacity-70"><Marquee items={["Clean", "Sealed", "Ready", "Returned"]} outline={false} speed={30} /></div>
          <Reveal className="relative z-10"><img src={img(`${kit.image}-cut`)} alt="" className="h-[clamp(260px,36vw,440px)] w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,.18)]" /></Reveal>
        </div>
      </section>

      <section className="bg-sheet pb-20">
        <div className="site grid overflow-hidden rounded-panel lg:grid-cols-2">
          <img src={img("kit-flatlay")} alt="Everything in a kit, laid out" className="h-full min-h-[360px] w-full bg-mist object-cover" />
          <div className="bg-sheet p-8 sm:p-14">
            <Eyebrow>Inside the bag</Eyebrow>
            <h2 className="display text-[clamp(28px,3.4vw,48px)] leading-[1]">Listed before you book. Exactly what you get.</h2>
            <ul className="mt-8 divide-y divide-line">
              {kit.inside.map((x, n) => (
                <li key={x} className="flex items-center justify-between py-4">
                  <span className="flex items-center gap-3 text-[16px]"><span className="mono text-xs text-muted">{String(n + 1).padStart(2, "0")}</span>{x}</span>
                  <Icon name="check" size={18} stroke={2} className="text-accent" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <KitShelf title="You might also need" />

      <div className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition duration-500 ${stuck ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"}`}>
        <div className="flex w-full max-w-xl items-center gap-4 rounded-[22px] border border-line bg-sheet/90 p-3 shadow-2xl backdrop-blur-xl">
          <img src={img(kit.image, true)} alt="" className="h-14 w-14 rounded-xl bg-mist object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{kit.name}</p>
            <p className="text-sm text-muted">{money(kit.pricePerDay)} / day</p>
          </div>
          <Pill className="h-11 px-5" onClick={() => add({ slug: kit.slug, size: "M", days: 2 })}>Book</Pill>
        </div>
      </div>
    </>
  );
}

/* ── How it works ────────────────────────────────────────────────────────── */

export function HowPage() {
  return (
    <>
      <PageHero image="airport-carousel" title="How it works" body="From the empty carousel to a clean shirt in about twenty minutes — and back again when your bag turns up." />
      <section className="site py-20">
        {steps.map((s, n) => (
          <Reveal key={s.title} className={`grid items-center gap-10 py-10 lg:grid-cols-2 ${n % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <img src={img(s.image)} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-panel object-cover" />
            <div>
              <p className="mono text-sm text-muted">STEP {String(n + 1).padStart(2, "0")}</p>
              <h2 className="display mt-3 text-[clamp(30px,3.6vw,52px)] leading-[1]">{s.title}</h2>
              <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink/75">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="bg-night py-20 text-white" style={{ background: "var(--night)" }}>
        <div className="site grid gap-10 lg:grid-cols-2">
          <Reveal>
            <Eyebrow dark>Chain of custody</Eyebrow>
            <h2 className="display text-[clamp(30px,4vw,56px)] leading-[1]">Sealed at the hub. Checked at every hand.</h2>
            <p className="mt-6 max-w-lg text-white/75">Every kit is packed and sealed by trained staff, with a numbered tamper-evident seal. Whoever hands it over reads the number off the bag — and if it does not match, the handover stops. When you return a kit, you reseal it with the return seal inside, and it is only opened again at an inspection hub.</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-3">
            {[["seal", "Numbered seal", "Recorded when the kit is sealed"], ["lock", "Never opened in transit", "Points and couriers only handle sealed bags"], ["shield", "Mismatch stops it", "A wrong number blocks the handover"], ["leaf", "Cleaned and reused", "Inspected, laundered and resealed"]].map(([i, t, b], n) => (
              <Reveal key={t} delay={n * 80} className="rounded-[22px] bg-nightCard p-6">
                <Icon name={i as "seal"} size={26} />
                <p className="mt-5 font-semibold">{t}</p>
                <p className="mt-1 text-sm text-white/65">{b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <PromiseRow />
    </>
  );
}

/* ── Partners ────────────────────────────────────────────────────────────── */

export function PartnersPage() {
  return (
    <>
      <PageHero image="partner-hotel" title="Become a partner" body="Cafés, hotels, hosts, lockers, couriers and laundries make the network. Earn on every kit that passes through your hands." />
      <section className="site py-20">
        <Reveal className="max-w-2xl">
          <h2 className="display text-[clamp(30px,4vw,56px)] leading-[1]">Six ways to work with {N_BRAND}</h2>
          <p className="mt-4 text-ink/70">See what you earn before you accept anything. Payouts every week, through the payment provider your market uses.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {partnerTypes.map((p, n) => (
            <Reveal key={p.title} delay={(n % 3) * 80}>
              <article className="group h-full overflow-hidden rounded-panel bg-mist">
                <div className="overflow-hidden"><img src={img(p.image, true)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="p-7">
                  <h3 className="display text-[22px]">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{p.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-mist py-20">
        <div className="site grid items-center gap-10 lg:grid-cols-2">
          <Reveal><img src={img("host-apartment")} alt="" className="aspect-[4/3] w-full rounded-panel object-cover" /></Reveal>
          <Reveal delay={100}>
            <h2 className="display text-[clamp(30px,4vw,52px)] leading-[1]">Live in your city in days</h2>
            <ul className="mt-8 space-y-4 text-[16px]">
              {["Apply in five minutes — we check your place or vehicle", "A short online course on sealed handovers", "Kits arrive sealed; you never open one", "Paid for every handover, return, leg or kit you service"].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-1 text-accent"><Icon name="check" size={18} stroke={2.2} /></span>{x}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Pill href="#/contact" arrow>Apply as a partner</Pill>
              <Pill href="#/faq" variant="outline" arrow>Partner questions</Pill>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ── Cities ──────────────────────────────────────────────────────────────── */

export function CitiesPage() {
  return (
    <>
      <PageHero image="city-bluehour" title="Cities" body="We open city by city with local partners. Pick up in one, return in another." />
      <section className="site py-20">
        {Object.entries(cities).map(([region, list]) => (
          <Reveal key={region} className="border-b border-line py-10 lg:grid lg:grid-cols-[240px_1fr]">
            <h2 className="display text-[26px]">{region}</h2>
            <div className="mt-5 flex flex-wrap gap-3 lg:mt-0">
              {list.map((c) => (
                <span key={c.name} className={`inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-semibold ${c.status === "live" ? "border-ink bg-ink text-white" : "border-line text-ink/70"}`}>
                  {c.status === "live" ? <span className="h-2 w-2 rounded-full bg-accent" /> : null}
                  {c.name}
                  <span className="text-xs font-normal opacity-70">{c.status === "live" ? "Live" : "Coming soon"}</span>
                </span>
              ))}
            </div>
          </Reveal>
        ))}
        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-panel bg-mist p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="display text-[28px]">Not in your city yet?</p>
            <p className="mt-2 text-ink/70">Run a café, a hotel or a fleet there? Help us open it.</p>
          </div>
          <Pill href="#/partners" arrow>Become a partner</Pill>
        </Reveal>
      </section>
    </>
  );
}

/* ── Our story ───────────────────────────────────────────────────────────── */

export function StoryPage() {
  return (
    <>
      <PageHero image="city-bluehour" title="Our story" body="Making the worst moment of a trip a short detour." />
      <section className="site grid items-center gap-12 py-20 lg:grid-cols-2">
        <Reveal><img src={img("team-packing")} alt="Our team packing kits" className="aspect-[4/5] w-full rounded-panel object-cover" /></Reveal>
        <Reveal delay={100}>
          <h2 className="display text-[clamp(32px,4.4vw,60px)] leading-[1]">Built for the moment the carousel stops</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-ink/75">Millions of bags go astray every year, and the traveller standing at an empty carousel has the same problem every time: nothing to wear tonight, nothing to brush their teeth with, and a day of shopping ahead of them.</p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">{N_BRAND} keeps sealed, clean kits waiting where travellers already are — cafés, hotels, lockers — and brings them to the door where it cannot. When the bag turns up, the kit goes back, gets cleaned and helps the next person.</p>
          <div className="mt-8"><Pill href="#/how-it-works" variant="outline" arrow>How it works</Pill></div>
        </Reveal>
      </section>
      <section className="bg-night py-20 text-white" style={{ background: "var(--night)" }}>
        <div className="site grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[["20 min", "median time to a kit"], ["3", "kits, four sizes"], ["1-way", "returns between cities"], ["100%", "new toiletries, every kit"]].map(([a, b], n) => (
            <Reveal key={a} delay={n * 80} className="border-l border-white/20 pl-6">
              <p className="display text-[clamp(40px,5vw,64px)] leading-none">{a}</p>
              <p className="mt-3 text-white/70">{b}</p>
            </Reveal>
          ))}
        </div>
        <p className="site mt-10 text-xs text-white/40">Sample figures for this proof of concept.</p>
      </section>
      <section className="site grid items-center gap-12 py-20 lg:grid-cols-2">
        <Reveal delay={100} className="lg:order-2"><img src={img("servicer-inspect")} alt="" className="aspect-[4/3] w-full rounded-panel object-cover" /></Reveal>
        <Reveal>
          <Eyebrow>Circular by design</Eyebrow>
          <h2 className="display text-[clamp(30px,4vw,54px)] leading-[1]">Rented, returned, renewed</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-ink/75">Instead of a suitcase of emergency shopping that ends up in a drawer, each kit travels many times. Garments are laundered and inspected by trained partners, worn-out pieces are recycled, and toiletries are always new.</p>
        </Reveal>
      </section>
    </>
  );
}

/* ── Contact ─────────────────────────────────────────────────────────────── */

export function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero image="partner-cafe" title="Contact us" body="Lost a bag right now? Open the app or find a rescue point. For everything else, we're here." />
      <div className="mt-6 overflow-hidden"><Marquee items={["Help around the clock", "Partners welcome", "Press and partnerships"]} speed={50} /></div>
      <section className="sheet mt-6 py-16">
        <div className="site">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["chat", "In-app chat, 24/7"], ["pin", "Avenida da Liberdade, Lisbon"], ["mail", brand.email], ["globe", "Instagram · TikTok · LinkedIn"]].map(([i, t]) => (
              <div key={t} className="flex items-center gap-4 rounded-[20px] bg-mist p-6">
                <Icon name={i as "chat"} size={22} />
                <span className="h-6 w-px bg-ink/15" />
                <span className="text-[15px]">{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
            <Reveal><img src={img("traveller-airport")} alt="" className="aspect-[4/3] w-full rounded-panel object-cover object-top lg:aspect-[4/5]" /></Reveal>
            <Reveal delay={100}>
              <h2 className="display text-[clamp(32px,4vw,56px)] leading-[1]">Let's talk</h2>
              <p className="mt-4 text-ink/70">Questions about a kit, a booking, a partnership or the press — write to us and we will answer within a day.</p>
              {sent ? (
                <div className="pop-in mt-8 rounded-[22px] bg-mist p-8">
                  <p className="display text-2xl">Message sent</p>
                  <p className="mt-2 text-ink/70">Thank you — we will reply by e-mail. (Demo site: nothing was sent.)</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[["Name", "text"], ["Email", "email"]].map(([l, t]) => <input key={l} required type={t} placeholder={l} aria-label={l} className="h-14 rounded-full border border-line bg-sheet px-6 outline-none transition focus:border-ink" />)}
                  <select aria-label="Topic" className="h-14 rounded-full border border-line bg-sheet px-6 outline-none sm:col-span-2" defaultValue="">
                    <option value="" disabled>What is it about?</option>
                    <option>A kit or a booking</option>
                    <option>Becoming a partner</option>
                    <option>Press</option>
                    <option>Something else</option>
                  </select>
                  <textarea required placeholder="Message" aria-label="Message" rows={5} className="rounded-[24px] border border-line bg-sheet px-6 py-4 outline-none transition focus:border-ink sm:col-span-2" />
                  <div className="sm:col-span-2"><Pill type="submit" arrow>Send message</Pill></div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────────────────── */

export function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero image="social-paris" title="FAQs" body="Quick answers about kits, pickups, deposits and returns." position="center 30%" />
      <section className="sheet mt-6 py-16 sm:py-24">
        <div className="site">
          <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
            <Eyebrow>Ask us anything</Eyebrow>
            <Reveal>
              <h2 className="display text-[clamp(32px,4.6vw,64px)] leading-[0.98]">Travel lighter<br /><span className="text-muted/70">Worry less</span></h2>
              <p className="mt-4 max-w-md text-ink/70">Everything about kits, pickup and delivery, deposits and returns.</p>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal><img src={img("traveller-airport")} alt="" className="aspect-[4/5] w-full rounded-panel object-cover" /></Reveal>
            <div className="space-y-3 rounded-panel bg-mist p-4 sm:p-6">
              {faqs.map((f, n) => {
                const isOpen = open === n;
                return (
                  <div key={f.q} className="flex gap-3">
                    <div className={`flex-1 rounded-[26px] bg-sheet transition ${isOpen ? "shadow-lg" : ""}`}>
                      <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : n)} className="display w-full px-6 py-5 text-left text-[17px] leading-snug">{f.q}</button>
                      <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <p className="min-h-0 overflow-hidden px-6 text-[15px] leading-relaxed text-ink/75"><span className="block pb-6">{f.a}</span></p>
                      </div>
                    </div>
                    <button type="button" aria-label={isOpen ? "Close answer" : "Open answer"} onClick={() => setOpen(isOpen ? null : n)} className={`flex h-[68px] w-20 shrink-0 items-center justify-center rounded-[26px] transition ${isOpen ? "bg-ink text-white" : "bg-sheet hover:bg-ink hover:text-white"}`}>
                      <Icon name={isOpen ? "minus" : "plus"} size={20} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <PromiseRow />
    </>
  );
}

/* ── Account and not-found ───────────────────────────────────────────────── */

export function AccountPage() {
  return (
    <section className="site flex min-h-[70vh] items-center justify-center py-20">
      <div className="w-full max-w-md rounded-panel bg-sheet p-10 text-center shadow-sm">
        <Icon name="phone" size={34} stroke={1.4} className="mx-auto" />
        <h1 className="display mt-5 text-[32px] leading-none">Your bookings live in the app</h1>
        <p className="mt-4 text-ink/70">Sign in to the {N_BRAND} app to see your kits, track a delivery and get your deposit back.</p>
        <div className="mt-8 flex flex-col gap-3">
          <Pill href="#/" arrow>App Store</Pill>
          <Pill href="#/" variant="outline" arrow>Google Play</Pill>
        </div>
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="site flex min-h-[60vh] flex-col items-center justify-center gap-6 py-20 text-center">
      <p className="display text-[clamp(64px,12vw,160px)] leading-none text-ink/15">404</p>
      <p className="display text-3xl">This page went missing — like a bag</p>
      <Pill href="#/" arrow>Back home</Pill>
    </section>
  );
}

