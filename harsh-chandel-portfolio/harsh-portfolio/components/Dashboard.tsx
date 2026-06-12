"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { monthlyTrend, topCampaigns, hero } from "@/lib/data";
import { Reveal, Section, formatINR } from "./ui";

const GOLD = "#E8C268";
const INDIGO = "#6E7BF2";
const MUTEDC = "#8B90A0";

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass px-4 py-3 text-xs">
      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
        {label}
      </p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="flex items-center gap-2 text-cream">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: p.color || p.fill }}
          />
          {p.name}:{" "}
          <span className="font-medium">
            {typeof p.value === "number" && p.value > 1000
              ? formatINR(p.value)
              : p.value}
          </span>
        </p>
      ))}
    </div>
  );
}

const tabs = ["Spend vs Revenue", "ROAS", "CPA", "CTR"] as const;
type Tab = (typeof tabs)[number];

function TrendPanel() {
  const [tab, setTab] = useState<Tab>("Spend vs Revenue");
  const cpaData = monthlyTrend.filter((m) => m.cpa !== null);

  return (
    <div className="glass p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl text-cream">
            Flagship account · 12-month trend
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Vasundhara Jewelry · Jun ’25 – Jun ’26 · Meta-attributed
          </p>
        </div>
        <div className="flex flex-wrap gap-1 rounded-full border border-white/[0.08] bg-ink-900/60 p-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === t
                  ? "bg-gold-400 text-ink-950"
                  : "text-muted hover:text-cream"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          {tab === "Spend vs Revenue" ? (
            <AreaChart data={monthlyTrend} margin={{ left: 8, right: 8 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GOLD} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="spd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={INDIGO} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={INDIGO} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" stroke={MUTEDC} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
                stroke={MUTEDC}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
              />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke={GOLD} strokeWidth={2} fill="url(#rev)" />
              <Area type="monotone" dataKey="spend" name="Spend" stroke={INDIGO} strokeWidth={2} fill="url(#spd)" />
            </AreaChart>
          ) : tab === "ROAS" ? (
            <LineChart data={monthlyTrend} margin={{ left: 8, right: 8 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" stroke={MUTEDC} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={MUTEDC} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}×`} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="roas" name="ROAS" stroke={GOLD} strokeWidth={2.5} dot={{ r: 3, fill: GOLD }} />
            </LineChart>
          ) : tab === "CPA" ? (
            <BarChart data={cpaData} margin={{ left: 8, right: 8 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" stroke={MUTEDC} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={MUTEDC} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(1)}K`} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="cpa" name="CPA" radius={[6, 6, 0, 0]}>
                {cpaData.map((m, i) => (
                  <Cell key={i} fill={m.cpa! < 2800 ? GOLD : INDIGO} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <AreaChart data={monthlyTrend} margin={{ left: 8, right: 8 }}>
              <defs>
                <linearGradient id="ctrg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={INDIGO} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={INDIGO} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" stroke={MUTEDC} fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke={MUTEDC} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="ctr" name="CTR %" stroke={INDIGO} strokeWidth={2} fill="url(#ctrg)" />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function TopCampaigns() {
  const sorted = [...topCampaigns]
    .filter((c) => c.roas !== null)
    .sort((a, b) => (b.roas ?? 0) - (a.roas ?? 0))
    .slice(0, 7);
  const max = Math.max(...sorted.map((c) => c.roas ?? 0));

  return (
    <div className="glass p-5 sm:p-7">
      <h3 className="font-display text-xl text-cream">Top campaigns by ROAS</h3>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Trailing 12 months · all accounts
      </p>
      <ul className="mt-6 space-y-4">
        {sorted.map((c) => (
          <li key={c.brand + c.name}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="truncate text-cream">
                <span className="text-muted">{c.brand} · </span>
                {c.name}
              </span>
              <span className="shrink-0 font-mono text-gold-300">
                {c.roas?.toFixed(2)}×
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigoX-500 to-gold-400"
                style={{ width: `${((c.roas ?? 0) / max) * 100}%` }}
              />
            </div>
            <p className="mt-1 font-mono text-[10px] text-muted">
              {formatINR(c.spend)} spend · {c.purchases} purchases
              {c.cpaINR ? ` · ₹${c.cpaINR.toLocaleString("en-IN")} CPA` : ""}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Funnel() {
  const steps = [
    { label: "Impressions", value: hero.impressions, display: "196.7M" },
    { label: "Reach", value: hero.reach, display: "70.1M" },
    { label: "Clicks", value: hero.clicks, display: "6.54M" },
    { label: "Purchases + Leads", value: 5142, display: "5,142" },
  ];
  return (
    <div className="glass p-5 sm:p-7">
      <h3 className="font-display text-xl text-cream">Portfolio funnel</h3>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Lifetime delivery · conversions within attribution window
      </p>
      <div className="mt-6 space-y-3">
        {steps.map((s, i) => {
          const width = 100 - i * 22;
          return (
            <div key={s.label} className="flex items-center gap-4">
              <div className="w-28 shrink-0 text-right">
                <p className="text-sm text-cream">{s.display}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {s.label}
                </p>
              </div>
              <div className="flex-1">
                <div
                  className="h-9 rounded-lg border border-white/[0.06]"
                  style={{
                    width: `${width}%`,
                    background: `linear-gradient(90deg, rgba(110,123,242,${0.15 + i * 0.1}), rgba(232,194,104,${0.1 + i * 0.12}))`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted">
        Blended link CTR of 3.3% on the portfolio&apos;s flagship spend —
        against a 0.8–1.5% category norm for Indian D2C — driven by
        Reels-first creative and disciplined refresh cadence.
      </p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Section
      id="dashboard"
      eyebrow="Performance Dashboard"
      title="The numbers, straight from the API"
      intro="Every chart below is generated from Meta Marketing API insights — account-level monthly series and campaign-level breakdowns. No rounding up, no vanity windows."
    >
      <div className="grid gap-6">
        <Reveal>
          <TrendPanel />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <TopCampaigns />
          </Reveal>
          <Reveal delay={0.1}>
            <Funnel />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
