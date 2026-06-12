"use client";

import { creatives, skills, showcase, contact, accounts } from "@/lib/data";
import { Counter, Reveal, Section, formatINR } from "./ui";

/* ── Creative Gallery ─────────────────────────────────────────── */
export function CreativeGallery() {
  return (
    <Section
      id="creative"
      eyebrow="Creative Gallery"
      title="Ads that did the work"
      intro="Real ad copy, headlines and CTAs pulled from live creatives in the account — each card carries the metric that earned its place here. Drop in exported creative assets to replace the tonal backgrounds."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {creatives.map((c, i) => (
          <Reveal key={c.headline} delay={i * 0.05}>
            <article className="glass glass-hover flex h-full flex-col overflow-hidden">
              <div
                className={`relative flex aspect-[4/3] items-end bg-gradient-to-br ${c.gradient} p-5`}
              >
                <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cream/80 backdrop-blur">
                  {c.format}
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-300">
                    {c.brand}
                  </p>
                  <h3 className="mt-1 font-display text-lg leading-snug text-cream">
                    {c.headline}
                  </h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="flex-1 text-sm leading-relaxed text-muted">
                  {c.body}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <span className="rounded-md bg-indigoX-500/15 px-2.5 py-1 text-xs font-medium text-indigoX-400">
                    {c.cta}
                  </span>
                  <span className="font-mono text-[10px] text-gold-300">
                    {c.metric}
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── Skills ───────────────────────────────────────────────────── */
export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title="The full performance stack"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.04}>
            <div className="glass glass-hover h-full p-5">
              <h3 className="font-display text-lg text-cream">{s.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {s.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── Results Showcase ─────────────────────────────────────────── */
export function Results() {
  return (
    <Section
      id="results"
      eyebrow="Results Showcase"
      title="Records on the board"
      intro="Personal bests across the portfolio — every figure traceable to a named campaign."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {showcase.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <div className="glass glass-hover relative h-full overflow-hidden p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-400/[0.07] blur-2xl"
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {s.label}
              </p>
              <p className="mt-3 font-display text-4xl text-gold-300">
                <Counter
                  value={s.value}
                  prefix={s.prefix ?? ""}
                  suffix={s.suffix ?? ""}
                  decimals={s.value % 1 !== 0 ? 2 : 0}
                />
              </p>
              <p className="mt-3 text-sm text-muted">{s.note}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Account ledger */}
      <Reveal delay={0.1}>
        <div className="glass mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] font-mono text-[10px] uppercase tracking-wider text-muted">
                <th className="px-5 py-4 font-medium">Account</th>
                <th className="px-5 py-4 font-medium">Vertical</th>
                <th className="px-5 py-4 text-right font-medium">Lifetime spend</th>
                <th className="px-5 py-4 text-right font-medium">Impressions</th>
                <th className="px-5 py-4 text-right font-medium">CTR</th>
                <th className="px-5 py-4 text-right font-medium">CPC</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((a) => (
                <tr
                  key={a.name}
                  className="border-b border-white/[0.04] transition-colors last:border-0 hover:bg-white/[0.02]"
                >
                  <td className="px-5 py-4 text-cream">{a.name}</td>
                  <td className="px-5 py-4 text-muted">{a.vertical}</td>
                  <td className="px-5 py-4 text-right font-mono text-gold-300">
                    {formatINR(a.spendINR)}
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-muted">
                    {(a.impressions / 1_000_000).toFixed(1)}M
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-muted">
                    {a.ctr}%
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-muted">
                    ₹{a.cpcINR.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  );
}

/* ── Testimonials (placeholders) ──────────────────────────────── */
const testimonials = [
  {
    quote:
      "Replace this with a real client quote — ideally one that names a number: ROAS, revenue, or growth over a period.",
    name: "Client Name",
    role: "Founder, Brand",
  },
  {
    quote:
      "Second placeholder — a quote about working style: communication, reporting cadence, ownership.",
    name: "Client Name",
    role: "Marketing Lead, Brand",
  },
  {
    quote:
      "Third placeholder — a quote about a specific moment: a festive-season scale-up, a turnaround, a launch.",
    name: "Client Name",
    role: "CEO, Brand",
  },
];

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="What partners say"
      intro="Placeholder cards — swap in real quotes as they come in. The layout is ready."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <figure className="glass h-full p-6">
              <div className="font-display text-4xl leading-none text-gold-400/40">
                “
              </div>
              <blockquote className="mt-2 text-sm leading-relaxed text-cream/75">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-white/[0.06] pt-4">
                <p className="text-sm font-medium text-cream">{t.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {t.role}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── About ────────────────────────────────────────────────────── */
export function About() {
  return (
    <Section id="about" eyebrow="About" title="Behind the dashboards">
      <Reveal>
        <div className="glass max-w-3xl p-7 sm:p-10">
          <p className="text-base leading-relaxed text-cream/85">
            I&apos;m Harsh — a Delhi-based performance marketer who has spent
            the last three years inside Meta ad accounts for Indian D2C brands.
            ₹3.9 crore deployed across seven accounts: a designer jewelry house
            scaling through wedding season, a premium womenswear label with a
            ₹10K+ basket, a kids&apos; décor brand in a niche category, an FMCG
            snacking launch, and a home-living brand taken from zero to a
            qualified lead pipeline in under ninety days.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted">
            My approach is systems over hunches: a dedicated creative-testing
            layer so scaling campaigns never gamble on unproven assets, seasonal
            budget calendars weighted to India&apos;s festive and wedding
            economy, retargeting structures that subsidise cold acquisition,
            and attribution that survives a GA4 cross-check. The same
            discipline shows up in reporting — clients see the same numbers I
            see, with the same caveats.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted">
            This entire site is built on that principle: every metric on this
            page was pulled programmatically from the Meta Marketing API,
            labelled with its date window, and left unrounded where it matters.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* ── Contact ──────────────────────────────────────────────────── */
export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's scale something"
      intro="Booking new accounts for Q3 2026. The fastest way to reach me is email or WhatsApp."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div className="flex h-full flex-col gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="glass glass-hover flex items-center justify-between p-5"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Email
                </p>
                <p className="mt-1 text-cream">{contact.email}</p>
              </div>
              <span className="text-gold-400">→</span>
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover flex items-center justify-between p-5"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  LinkedIn
                </p>
                <p className="mt-1 text-cream">/in/harshchandel</p>
              </div>
              <span className="text-gold-400">→</span>
            </a>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover flex items-center justify-between p-5"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  WhatsApp
                </p>
                <p className="mt-1 text-cream">Message directly</p>
              </div>
              <span className="text-gold-400">→</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            className="glass p-6 sm:p-8"
            action={`mailto:${contact.email}`}
            method="post"
            encType="text/plain"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  className="mt-1.5 w-full rounded-lg border border-white/[0.08] bg-ink-900/70 px-4 py-2.5 text-sm text-cream placeholder:text-muted/60"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-1.5 w-full rounded-lg border border-white/[0.08] bg-ink-900/70 px-4 py-2.5 text-sm text-cream placeholder:text-muted/60"
                  placeholder="you@brand.com"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                What are you scaling?
              </span>
              <textarea
                name="message"
                rows={4}
                required
                className="mt-1.5 w-full rounded-lg border border-white/[0.08] bg-ink-900/70 px-4 py-2.5 text-sm text-cream placeholder:text-muted/60"
                placeholder="Brand, category, current monthly spend, and what's blocking growth"
              />
            </label>
            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-gold-400 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.01]"
            >
              Send message
            </button>
            <p className="mt-3 text-center font-mono text-[10px] text-muted/70">
              Wire this form to Formspree, Resend, or a /api route before launch.
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

/* ── Footer ───────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="font-display text-cream">
          Harsh<span className="text-gold-400">.</span>Chandel
        </p>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Metrics sourced live from Meta Marketing API · © 2026
        </p>
      </div>
    </footer>
  );
}
