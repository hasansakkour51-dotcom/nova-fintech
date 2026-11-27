"use client";

import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  CircleDollarSign,
  Gauge,
  Layers3,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

const featureData = [
  {
    number: "01",
    label: "Portfolio intelligence",
    title: "See the whole picture.",
    description:
      "Understand how every asset contributes to your portfolio, performance, and overall risk.",
    className: "lg:col-span-7",
  },
  {
    number: "02",
    label: "Market intelligence",
    title: "Know what moves your money.",
    description:
      "Follow the markets that matter with signals designed to separate movement from meaningful change.",
    className: "lg:col-span-5",
  },
  {
    number: "03",
    label: "Smart risk",
    title: "Stay ahead of your exposure.",
    description:
      "Identify concentration, volatility, and allocation shifts before they become expensive surprises.",
    className: "lg:col-span-5",
  },
  {
    number: "04",
    label: "Financial clarity",
    title: "Turn goals into a plan.",
    description:
      "Connect your capital to real objectives and understand whether you're on track to reach them.",
    className: "lg:col-span-7",
  },
];

function PortfolioVisual() {
  const bars = [38, 52, 45, 68, 57, 78, 64, 86, 73, 92, 81, 96];

  return (
    <div className="relative mt-8 min-h-[190px] overflow-hidden rounded-2xl border border-white/[0.06] bg-[#090f15] p-4">
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-[8px] text-white/25">Portfolio value</p>

          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-semibold tracking-[-0.05em] text-white/90">
              $284.9K
            </span>

            <span className="text-[8px] font-semibold text-emerald-300/70">
              +18.42%
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-emerald-400/10 bg-emerald-400/[0.04] px-2 py-1.5">
          <TrendingUp size={11} className="text-emerald-300/70" />
          <span className="text-[7px] text-emerald-300/55">
            Outperforming
          </span>
        </div>
      </div>

      <div className="relative mt-8 flex h-[82px] items-end gap-1.5">
        {bars.map((height, index) => (
          <div
            key={index}
            className="group relative flex flex-1 items-end"
            style={{ height: `${height}%` }}
          >
            <div
              className={`w-full rounded-t-sm transition-all duration-500 ${
                index === bars.length - 1
                  ? "bg-emerald-400/80 shadow-[0_0_18px_rgba(52,211,153,0.18)]"
                  : "bg-emerald-400/[0.16] group-hover:bg-emerald-400/[0.35]"
              }`}
              style={{ height: "100%" }}
            />

            {index === bars.length - 1 && (
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[7px] text-emerald-300/70">
                +4.2%
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="relative mt-2 flex justify-between text-[7px] text-white/15">
        <span>Jan</span>
        <span>Apr</span>
        <span>Jul</span>
        <span>Oct</span>
        <span>Now</span>
      </div>
    </div>
  );
}

function MarketVisual() {
  const markets = [
    {
      name: "S&P 500",
      value: "5,842.31",
      change: "+1.24%",
      width: "72%",
    },
    {
      name: "NASDAQ",
      value: "18,736.44",
      change: "+1.86%",
      width: "86%",
    },
    {
      name: "Gold",
      value: "$2,684.20",
      change: "+0.74%",
      width: "44%",
    },
    {
      name: "Bitcoin",
      value: "$91,482",
      change: "+2.18%",
      width: "94%",
    },
  ];

  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#090f15] p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-400/[0.07] text-blue-300/70">
            <ActivityIcon />
          </div>

          <div>
            <p className="text-[8px] text-white/25">Market pulse</p>
            <p className="text-[9px] font-medium text-white/55">
              Live intelligence
            </p>
          </div>
        </div>

        <span className="flex items-center gap-1 text-[7px] text-emerald-300/50">
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          Live
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {markets.map((market) => (
          <div key={market.name}>
            <div className="flex items-center justify-between">
              <span className="text-[8px] text-white/35">
                {market.name}
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[8px] font-medium text-white/55">
                  {market.value}
                </span>

                <span className="text-[7px] font-semibold text-emerald-300/60">
                  {market.change}
                </span>
              </div>
            </div>

            <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/[0.045]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-400/30 to-blue-400/80"
                style={{ width: market.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskVisual() {
  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#090f15] p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[8px] text-white/25">Risk exposure</p>
          <p className="mt-1 text-lg font-semibold tracking-[-0.04em] text-white/85">
            Moderate
          </p>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400/[0.07] text-emerald-300/70">
          <Gauge size={14} strokeWidth={1.6} />
        </div>
      </div>

      <div className="mt-7">
        <div className="relative h-2 overflow-hidden rounded-full bg-white/[0.05]">
          <div className="h-full w-[58%] rounded-full bg-gradient-to-r from-emerald-400/40 via-emerald-400/80 to-blue-400/80" />
        </div>

        <div className="mt-2 flex justify-between text-[7px] text-white/20">
          <span>Conservative</span>
          <span>Balanced</span>
          <span>Aggressive</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2">
        {[
          ["Volatility", "12.4%", "Low"],
          ["Diversification", "87", "Strong"],
          ["Tech exposure", "31%", "Above target"],
        ].map(([label, value, status]) => (
          <div
            key={label}
            className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-2.5"
          >
            <p className="text-[7px] text-white/20">{label}</p>

            <p className="mt-1 text-[10px] font-semibold text-white/65">
              {value}
            </p>

            <p
              className={`mt-0.5 text-[7px] ${
                status === "Above target"
                  ? "text-amber-300/50"
                  : "text-emerald-300/45"
              }`}
            >
              {status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoalsVisual() {
  const goals = [
    {
      label: "Home",
      value: "72%",
      amount: "$180K / $250K",
      width: "72%",
    },
    {
      label: "Emergency",
      value: "72%",
      amount: "$18K / $25K",
      width: "72%",
    },
    {
      label: "Retirement",
      value: "70%",
      amount: "$420K / $600K",
      width: "70%",
    },
  ];

  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#090f15] p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/[0.07] text-emerald-300/70">
            <CircleDollarSign size={13} />
          </div>

          <div>
            <p className="text-[8px] text-white/25">Financial goals</p>
            <p className="text-[9px] font-medium text-white/55">
              Progress at a glance
            </p>
          </div>
        </div>

        <span className="text-[7px] text-emerald-300/50">
          4 months ahead
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {goals.map((goal) => (
          <div key={goal.label}>
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-medium text-white/40">
                {goal.label}
              </span>

              <div className="text-right">
                <span className="text-[8px] font-semibold text-white/55">
                  {goal.value}
                </span>

                <span className="ml-1.5 text-[7px] text-white/20">
                  {goal.amount}
                </span>
              </div>
            </div>

            <div className="mt-1.5 h-[4px] overflow-hidden rounded-full bg-white/[0.045]">
              <div
                className="h-full rounded-full bg-emerald-400/70"
                style={{ width: goal.width }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-400/[0.08] bg-emerald-400/[0.025] px-3 py-2.5">
        <Sparkles size={11} className="shrink-0 text-emerald-300/60" />

        <span className="text-[8px] leading-4 text-white/35">
          Your current trajectory puts you ahead of schedule.
        </span>
      </div>
    </div>
  );
}

function ActivityIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-[13px] w-[13px]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 11.5h3l2-5 3.2 9 2.2-6h4.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="section-container">
        {/* Section intro */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/55">
              <span className="h-px w-6 bg-emerald-400/50" />
              One intelligent layer
            </div>

            <h2 className="mt-5 max-w-xl text-[clamp(2.2rem,5vw,4.7rem)] font-semibold leading-[0.95] tracking-[-0.07em] text-white/95">
              Everything you need to
              <span className="green-text"> invest with intent.</span>
            </h2>
          </div>

          <div className="lg:pb-2 lg:pl-12">
            <p className="max-w-xl text-sm leading-7 text-white/35 sm:text-[15px] sm:leading-8">
              NOVA brings your portfolio, markets, risk, and long-term goals
              into one clear view — so every decision starts with context.
            </p>
          </div>
        </div>

        {/* Feature grid */}
        <div className="mt-14 grid gap-3 lg:grid-cols-12">
          {/* Feature 01 */}
          <article className="group relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-white/[0.018] p-5 transition-all duration-500 hover:border-emerald-400/[0.16] hover:bg-white/[0.025] sm:p-7 lg:col-span-7 lg:p-8">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-emerald-400/[0.035] blur-[90px] transition-all duration-700 group-hover:bg-emerald-400/[0.06]" />

            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-semibold tracking-[0.16em] text-emerald-300/50">
                    {featureData[0].number}
                  </span>

                  <span className="h-px w-5 bg-white/10" />

                  <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/25">
                    {featureData[0].label}
                  </span>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/25 transition-all duration-300 group-hover:border-emerald-400/15 group-hover:text-emerald-300/70">
                  <BarChart3 size={15} strokeWidth={1.5} />
                </div>
              </div>

              <h3 className="mt-7 max-w-lg text-2xl font-semibold tracking-[-0.05em] text-white/90 sm:text-3xl">
                {featureData[0].title}
              </h3>

              <p className="mt-3 max-w-lg text-[11px] leading-6 text-white/30 sm:text-xs sm:leading-7">
                {featureData[0].description}
              </p>

              <PortfolioVisual />
            </div>
          </article>

          {/* Feature 02 */}
          <article className="group relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-white/[0.018] p-5 transition-all duration-500 hover:border-blue-400/[0.15] hover:bg-white/[0.025] sm:p-7 lg:col-span-5 lg:p-8">
            <div className="absolute right-[-80px] top-[-60px] h-52 w-52 rounded-full bg-blue-400/[0.035] blur-[90px] transition-all duration-700 group-hover:bg-blue-400/[0.06]" />

            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-semibold tracking-[0.16em] text-blue-300/50">
                    {featureData[1].number}
                  </span>

                  <span className="h-px w-5 bg-white/10" />

                  <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/25">
                    {featureData[1].label}
                  </span>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/25 transition-all duration-300 group-hover:border-blue-400/15 group-hover:text-blue-300/70">
                  <TrendingUp size={15} strokeWidth={1.5} />
                </div>
              </div>

              <h3 className="mt-7 max-w-md text-2xl font-semibold tracking-[-0.05em] text-white/90 sm:text-3xl">
                {featureData[1].title}
              </h3>

              <p className="mt-3 max-w-md text-[11px] leading-6 text-white/30 sm:text-xs sm:leading-7">
                {featureData[1].description}
              </p>

              <MarketVisual />
            </div>
          </article>

          {/* Feature 03 */}
          <article className="group relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-white/[0.018] p-5 transition-all duration-500 hover:border-emerald-400/[0.15] hover:bg-white/[0.025] sm:p-7 lg:col-span-5 lg:p-8">
            <div className="absolute bottom-[-80px] left-[-60px] h-52 w-52 rounded-full bg-emerald-400/[0.025] blur-[90px] transition-all duration-700 group-hover:bg-emerald-400/[0.05]" />

            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-semibold tracking-[0.16em] text-emerald-300/50">
                    {featureData[2].number}
                  </span>

                  <span className="h-px w-5 bg-white/10" />

                  <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/25">
                    {featureData[2].label}
                  </span>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/25 transition-all duration-300 group-hover:border-emerald-400/15 group-hover:text-emerald-300/70">
                  <Gauge size={15} strokeWidth={1.5} />
                </div>
              </div>

              <h3 className="mt-7 max-w-md text-2xl font-semibold tracking-[-0.05em] text-white/90 sm:text-3xl">
                {featureData[2].title}
              </h3>

              <p className="mt-3 max-w-md text-[11px] leading-6 text-white/30 sm:text-xs sm:leading-7">
                {featureData[2].description}
              </p>

              <RiskVisual />
            </div>
          </article>

          {/* Feature 04 */}
          <article className="group relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-white/[0.018] p-5 transition-all duration-500 hover:border-emerald-400/[0.15] hover:bg-white/[0.025] sm:p-7 lg:col-span-7 lg:p-8">
            <div className="absolute bottom-[-100px] right-[-60px] h-60 w-60 rounded-full bg-emerald-400/[0.035] blur-[100px] transition-all duration-700 group-hover:bg-emerald-400/[0.06]" />

            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-semibold tracking-[0.16em] text-emerald-300/50">
                    {featureData[3].number}
                  </span>

                  <span className="h-px w-5 bg-white/10" />

                  <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/25">
                    {featureData[3].label}
                  </span>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/25 transition-all duration-300 group-hover:border-emerald-400/15 group-hover:text-emerald-300/70">
                  <Wallet size={15} strokeWidth={1.5} />
                </div>
              </div>

              <h3 className="mt-7 max-w-lg text-2xl font-semibold tracking-[-0.05em] text-white/90 sm:text-3xl">
                {featureData[3].title}
              </h3>

              <p className="mt-3 max-w-lg text-[11px] leading-6 text-white/30 sm:text-xs sm:leading-7">
                {featureData[3].description}
              </p>

              <GoalsVisual />
            </div>
          </article>
        </div>

        {/* Bottom intelligence strip */}
        <div className="mt-3 overflow-hidden rounded-[22px] border border-white/[0.06] bg-white/[0.012]">
          <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/[0.06] text-emerald-300/60">
                <BrainCircuit size={14} strokeWidth={1.5} />
              </div>

              <div>
                <p className="text-[9px] font-medium text-white/45">
                  Built around your financial context
                </p>

                <p className="mt-1 max-w-xl text-[9px] leading-5 text-white/20">
                  Every signal is connected to the bigger picture — your
                  allocation, risk profile, goals, and time horizon.
                </p>
              </div>
            </div>

            <a
              href="#portfolio"
              className="group flex shrink-0 items-center gap-2 text-[9px] font-semibold text-white/35 transition-colors hover:text-emerald-300"
            >
              Explore the experience
              <ArrowUpRight
                size={12}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}