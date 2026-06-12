"use client";

import { caseStudies } from "@/lib/data";
import { Reveal, Section } from "./ui";

export default function CaseStudies() {
  return (
    <Section
      id="case-studies"
      eyebrow="Case Studies"
      title="Campaign dossiers"
      intro="Four accounts, four different problems — high-AOV jewelry, premium fashion, niche kids' décor, and a cold-start lead engine. Each dossier is built from real campaign data."
    >
      <div className="space-y-8">
        {caseStudies.map((cs, idx) => {
          const accentText =
            cs.accent === "gold" ? "text-gold-300" : "text-indigoX-400";
          const accentBorder =
            cs.accent === "gold"
              ? "border-gold-400/25"
              : "border-indigoX-500/25";
          return (
            <Reveal key={cs.id} delay={idx * 0.05}>
              <article className={`glass glass-hover overflow-hidden border ${accentBorder}`}>
                <div className="grid gap-0 lg:grid-cols-[1.2fr_1fr]">
                  {/* Narrative */}
                  <div className="p-6 sm:p-9">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                      Dossier {String(idx + 1).padStart(2, "0")} · {cs.industry}
                    </p>
                    <h3 className="mt-3 font-display text-2xl text-cream sm:text-3xl">
                      {cs.brand}
                    </h3>
                    <p className={`mt-1 font-mono text-[11px] ${accentText}`}>
                      {cs.window}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-cream/90">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Objective —{" "}
                      </span>
                      {cs.objective}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Strategy
                      </p>
                      <ul className="mt-2 space-y-2">
                        {cs.strategy.map((s) => (
                          <li
                            key={s}
                            className="flex gap-3 text-sm leading-relaxed text-muted"
                          >
                            <span className={`mt-[7px] h-1 w-1 shrink-0 rounded-full ${cs.accent === "gold" ? "bg-gold-400" : "bg-indigoX-400"}`} />
                            <span className="text-cream/80">{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Audience
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-cream/75">
                          {cs.audience}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          Creative approach
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-cream/75">
                          {cs.creative}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm text-muted">
                      <span className="font-mono text-[10px] uppercase tracking-wider">
                        Budget —{" "}
                      </span>
                      {cs.budget}
                    </p>
                  </div>

                  {/* Results rail */}
                  <div className="border-t border-white/[0.06] bg-ink-900/50 p-6 sm:p-9 lg:border-l lg:border-t-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                      Results
                    </p>
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
                      {cs.results.map((r) => (
                        <div key={r.label}>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                            {r.label}
                          </dt>
                          <dd className={`mt-1 font-display text-lg leading-tight ${accentText}`}>
                            {r.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="hairline my-6" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Key learning
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-cream/80">
                      {cs.learnings}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
