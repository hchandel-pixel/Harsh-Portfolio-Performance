"use client";

import { motion } from "framer-motion";
import { hero } from "@/lib/data";
import { Counter } from "./ui";

const stats = [
  { label: "Total spend managed", value: 3.89, prefix: "₹", suffix: " Cr", decimals: 2 },
  { label: "Attributed revenue · 12 mo", value: 2.82, prefix: "₹", suffix: " Cr+", decimals: 2 },
  { label: "Best campaign ROAS", value: 4.91, suffix: "×", decimals: 2 },
  { label: "Purchases tracked", value: 4800, suffix: "+", decimals: 0 },
  { label: "Leads generated", value: 342, decimals: 0 },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-indigoX-500/10 blur-[160px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-200px] top-40 h-[400px] w-[400px] rounded-full bg-gold-400/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          {hero.location} · {hero.brandsManaged} ad accounts · live Meta Ads data
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.05] tracking-tight text-cream sm:text-6xl md:text-7xl"
        >
          {hero.name}
          <span className="block mt-3 text-2xl font-normal leading-snug text-muted sm:text-3xl md:text-4xl">
            I scale Indian D2C brands on Meta —{" "}
            <span className="text-gold-300">
              ₹3.9 crore deployed, every number below is from the ad account.
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted"
        >
          {hero.title}. Jewelry, fashion, kids&apos; décor, FMCG, home &amp;
          living — full-funnel campaign architecture, creative testing systems,
          and attribution you can audit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a
            href="#case-studies"
            className="rounded-full bg-gold-400 px-6 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
          >
            See the case studies
          </a>
          <a
            href="#dashboard"
            className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-cream transition-colors hover:border-white/30"
          >
            Open the dashboard
          </a>
        </motion.div>

        {/* Live stat ledger */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="glass mt-16 grid grid-cols-2 gap-px overflow-hidden p-0 sm:grid-cols-3 lg:grid-cols-5"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="border-white/[0.05] bg-ink-900/40 px-5 py-6 [&:not(:first-child)]:border-l max-sm:[&:nth-child(odd)]:border-l-0 sm:max-lg:[&:nth-child(3n+1)]:border-l-0"
            >
              <div className="font-display text-2xl text-cream sm:text-3xl">
                <Counter
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.decimals}
                  duration={1.4 + i * 0.15}
                />
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>

        <p className="mt-3 font-mono text-[10px] tracking-wide text-muted/70">
          Source: Meta Marketing API · snapshot 11 Jun 2026 · revenue &amp;
          purchases reflect Meta-attributed conversions within the trailing
          12-month attribution window
        </p>
      </div>
    </section>
  );
}
