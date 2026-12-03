import { useEffect, useState } from "react";
import { brand } from "../brands";
import { N_BRAND } from "../content";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/kit";

/**
 * Privacy, terms and cookies — one layout, three documents.
 *
 * These are written for the proof of concept: they describe how the service is designed to
 * work and say plainly what this website does today. They are not legal advice and would be
 * replaced by counsel-reviewed text before a real launch.
 */

type Section = { id: string; title: string; body: string[] };
type Doc = { slug: "privacy" | "terms" | "cookies"; title: string; intro: string; updated: string; sections: Section[] };

const DOCS: Doc[] = [
  {
    slug: "privacy",
    title: "Privacy policy",
    intro: `What ${N_BRAND} would collect to get a kit to you, why, how long it is kept, and what you can ask us to do with it.`,
    updated: "3 December 2026",
    sections: [
      {
        id: "this-site",
        title: "This website today",
        body: [
          "This site is a proof of concept. It has no accounts, takes no payments and sends nothing you type to a server: the e-mail box in the footer only says thank you.",
          "Fonts are loaded from Google Fonts, which means your browser asks Google's servers for them and Google sees your IP address. Nothing else is fetched from a third party.",
        ],
      },
      {
        id: "what",
        title: "What the service collects",
        body: [
          "To rent a kit: your name, e-mail address, phone number, the sizes you choose, where you collect it or where it is delivered, and your payment method (held by the payment provider, never by us).",
          "To find the nearest kit: your location, only while you are looking and only if you allow it.",
          "To keep the service safe: the time and device of each sign-in, and a record of every hand-over — who gave the kit, who received it, the seal number and when.",
        ],
      },
      {
        id: "why",
        title: "Why we use it",
        body: [
          "To provide the rental you asked for (contract), to stop fraud and keep the kits safe (legitimate interest), to keep the records the law requires for payments and tax (legal obligation), and — only if you say yes — to send you news (consent).",
        ],
      },
      {
        id: "who",
        title: "Who sees it",
        body: [
          "The rescue point or courier handling your kit sees your first name and the reservation code — not your contact details or payment.",
          "Processors that run parts of the service for us: hosting and database, the payment provider, e-mail and push notifications, maps. Each is bound by a data-processing agreement.",
          "We do not sell personal data, and brands that place products in kits never receive it.",
        ],
      },
      {
        id: "how-long",
        title: "How long we keep it",
        body: [
          "Your account, for as long as you keep it. Rentals and payments, for the period tax law requires. Location, not at all once your search is over. Sign-in records, ninety days.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        body: [
          "You can ask for a copy of your data, correct it, have it erased, restrict or object to its use, and take it elsewhere. In the app this is under Account → Privacy; or write to us from the contact page. You can also complain to your data-protection authority — in Portugal, the CNPD.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of rental",
    intro: "The short version of the agreement when you rent a kit: what you get, what you pay, and what happens when you return it — or don't.",
    updated: "3 December 2026",
    sections: [
      {
        id: "kit",
        title: "The kit",
        body: [
          "Every kit is cleaned, checked and sealed before it reaches a rescue point. The seal number is recorded at every hand-over. If the seal is broken when you receive it, don't accept it — we'll find you another.",
        ],
      },
      {
        id: "price",
        title: "Price and deposit",
        body: [
          "You pay the daily price for the days you choose. A refundable deposit is held on your card at the same time.",
          "The full price, the deposit and anything else you could be charged are shown before you confirm. Nothing is added later without telling you first.",
        ],
      },
      {
        id: "return-or-keep",
        title: "Return it, or keep it",
        body: [
          "Return: reseal the kit and drop it at any rescue point, in that city or another. The deposit is released once it is checked in.",
          "Keep: if you'd rather keep the clothes and the bag, you can. The deposit becomes the purchase price and nothing more is charged. Toiletries and anything opened are yours either way.",
        ],
      },
      {
        id: "late",
        title: "Returning late",
        body: [
          "Extra days are charged at the daily price, capped so that you never pay more than the kit's full value.",
        ],
      },
      {
        id: "cancel",
        title: "Cancelling",
        body: [
          "Cancel free of charge until the kit is handed to you or leaves with a courier. After that, the first day is charged and the deposit is released.",
        ],
      },
      {
        id: "liability",
        title: "Our responsibility",
        body: [
          "We are responsible for the kit being clean, complete and as described. We are not responsible for your lost luggage itself — keep your airline's report and receipts: many airlines and travel insurers refund essentials bought while a bag is missing, and a rental receipt counts.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookies",
    intro: "What this site stores in your browser — which is very little.",
    updated: "3 December 2026",
    sections: [
      {
        id: "none",
        title: "No tracking cookies",
        body: [
          "This site sets no cookies, runs no analytics and shows no advertising. There is nothing to accept or refuse.",
        ],
      },
      {
        id: "storage",
        title: "One small note in your browser",
        body: [
          `After the newsletter window has appeared once, the site remembers that in your browser's local storage (“${brand.id}-newsletter-seen”), so it doesn't appear again. It never leaves your device. Clear your browser's site data to remove it.`,
        ],
      },
      {
        id: "fonts",
        title: "Fonts",
        body: [
          "Typefaces are loaded from Google Fonts. Google may log the request; it does not set cookies for it.",
        ],
      },
    ],
  },
];

export function LegalPage({ slug }: { slug?: string }) {
  const doc = DOCS.find((d) => d.slug === slug) ?? DOCS[0];
  const [active, setActive] = useState(doc.sections[0].id);

  // Highlight the section being read in the contents list.
  useEffect(() => {
    setActive(doc.sections[0].id);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (seen) setActive(seen.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    doc.sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [doc]);

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <section className="site pb-10 pt-10 sm:pt-16">
        <nav aria-label="Policies" className="flex flex-wrap gap-2">
          {DOCS.map((d) => (
            <a key={d.slug} href={`#/legal/${d.slug}`} aria-current={d.slug === doc.slug ? "page" : undefined} className={`inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold transition ${d.slug === doc.slug ? "bg-ink text-white" : "border border-ink/15 hover:border-ink/50"}`}>
              {d.title}
            </a>
          ))}
        </nav>
        <h1 className="display rise mt-10 text-[clamp(40px,6vw,88px)] leading-[0.95]">{doc.title}</h1>
        <p className="rise mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/75" style={{ animationDelay: "100ms" }}>{doc.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-[13px] text-muted">
          <span>Last updated {doc.updated}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 font-semibold text-ink/80"><Icon name="shield" size={14} /> Sample text for a proof of concept — not legal advice</span>
        </div>
      </section>
      <section className="sheet py-14 sm:py-20">
        <div className="site grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="mono mb-4 text-[11px] uppercase tracking-widest text-muted">On this page</p>
            <ul className="space-y-1 border-l border-line">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => jump(s.id)} className={`-ml-px block border-l-2 py-1.5 pl-4 text-left text-[14px] transition ${active === s.id ? "border-ink font-semibold text-ink" : "border-transparent text-ink/60 hover:text-ink"}`}>
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
          <div className="max-w-2xl">
            {doc.sections.map((s, n) => (
              <Reveal key={s.id}>
                <article id={s.id} className={`scroll-mt-28 ${n > 0 ? "mt-12 border-t border-line pt-12" : ""}`}>
                  <p className="mono text-[11px] uppercase tracking-widest text-muted">{String(n + 1).padStart(2, "0")}</p>
                  <h2 className="display mt-2 text-[clamp(24px,2.4vw,32px)] leading-tight">{s.title}</h2>
                  {s.body.map((p, i) => <p key={i} className="mt-4 text-[16px] leading-relaxed text-ink/80">{p}</p>)}
                </article>
              </Reveal>
            ))}
            <div className="mt-16 flex flex-col gap-4 rounded-panel bg-mist p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="display text-[22px]">A question we didn't answer?</p>
                <p className="mt-1 text-[15px] text-ink/70">Write to us — a person replies.</p>
              </div>
              <a href="#/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-white transition hover:bg-ink/85">Contact us <Icon name="arrowDR" size={16} stroke={2} /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
