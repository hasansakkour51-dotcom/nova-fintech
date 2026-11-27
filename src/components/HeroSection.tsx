"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleDollarSign,
  Eye,
  Layers3,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

const portfolioPoints = [
  42, 48, 44, 52, 50, 58, 55, 64, 61, 70, 67, 76, 73, 82, 79, 91,
];

const marketData = [
  {
    name: "S&P 500",
    value: "5,842.31",
    change: "+1.24%",
  },
  {
    name: "NASDAQ",
    value: "18,736.44",
    change: "+1.86%",
  },
  {
    name: "Gold",
    value: "$2,684.20",
    change: "+0.74%",
  },
];

function MiniChart({
  values,
  positive = true,
}: {
  values: number[];
  positive?: boolean;
}) {
  const width = 90;
  const height = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / range) * (height - 5) - 2;

      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-7 w-[90px] overflow-visible"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#34d399" : "#f87171"}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PortfolioChart() {
  const width = 760;
  const height = 250;

  const min = Math.min(...portfolioPoints);
  const max = Math.max(...portfolioPoints);
  const range = max - min || 1;

  const points = portfolioPoints
    .map((value, index) => {
      const x = (index / (portfolioPoints.length - 1)) * width;
      const y = height - ((value - min) / range) * (height - 34) - 17;

      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="none"
      aria-label="Portfolio performance chart"
      role="img"
    >
      <defs>
        <linearGradient id="novaChartFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>

        <filter id="novaChartGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <polygon points={areaPoints} fill="url(#novaChartFill)" />

      {[0, 1, 2, 3].map((line) => {
        const y = 28 + line * 64;

        return (
          <line
            key={line}
            x1="0"
            y1={y}
            x2={width}
            y2={y}
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="1"
          />
        );
      })}

      <polyline
        points={points}
        fill="none"
        stroke="#34d399"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#novaChartGlow)"
      />

      <circle
        cx={width}
        cy={
          height -
          ((portfolioPoints.at(-1)! - min) / range) * (height - 34) -
          17
        }
        r="4"
        fill="#07100c"
        stroke="#6ee7b7"
        strokeWidth="2"
      />
    </svg>
  );
}

function MarketTicker() {
  return (
    <div className="border-y border-white/[0.055] bg-white/[0.012]">
      <div className="section-container overflow-hidden">
        <div className="flex min-w-max items-center divide-x divide-white/[0.055]">
          {[
            ["S&P 500", "5,842.31", "+1.24%"],
            ["NASDAQ", "18,736.44", "+1.86%"],
            ["DOW JONES", "43,221.14", "+0.68%"],
            ["GOLD", "$2,684.20", "+0.74%"],
            ["BTC", "$98,420", "+2.18%"],
          ].map(([name, value, change]) => (
            <div
              key={name}
              className="flex items-center gap-3 px-5 py-3.5 first:pl-0"
            >
              <span className="text-[8px] font-semibold tracking-[0.12em] text-white/20">
                {name}
              </span>

              <span className="text-[9px] font-medium text-white/45">
                {value}
              </span>

              <span className="text-[8px] font-semibold text-emerald-300/60">
                {change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-32 sm:pt-40"
    >
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[680px] w-[1000px] -translate-x-1/2 rounded-full bg-emerald-400/[0.025] blur-[150px]"
        aria-hidden="true"
      />

      <div className="section-container relative">
        {/* Editorial Hero */}
        <div className="grid items-end gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20">
          {/* Left */}
          <div className="max-w-3xl">
            <div className="reveal flex items-center gap-3">
              <span className="h-px w-8 bg-emerald-400/50" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-emerald-300/55">
                Intelligent wealth platform
              </span>
            </div>

            <h1 className="reveal mt-7 text-[clamp(3.5rem,7.5vw,7.8rem)] font-semibold leading-[0.84] tracking-[-0.085em] [animation-delay:120ms]">
              Build wealth
              <br />
              <span className="green-text">with clarity.</span>
            </h1>

            <p className="reveal mt-8 max-w-xl text-sm leading-7 text-white/38 [animation-delay:220ms] sm:text-[15px] sm:leading-8">
              A clearer view of your portfolio, the markets, and the
              decisions that shape your financial future.
            </p>

            <div className="reveal mt-8 flex flex-col gap-3 [animation-delay:320ms] sm:flex-row">
              <a
                href="#portfolio"
                className="group flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3.5 text-[11px] font-bold text-[#06100c] transition-all duration-300 hover:bg-emerald-300 hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]"
              >
                <span>Explore NOVA</span>

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="#how-it-works"
                className="group flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] px-5 py-3.5 text-[11px] font-semibold text-white/45 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.025] hover:text-white/75"
              >
                <span>How NOVA works</span>

                <ArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <div className="reveal mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 [animation-delay:420ms]">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={13}
                  className="text-emerald-400/55"
                  strokeWidth={1.6}
                />

                <span className="text-[9px] text-white/25">
                  Secure infrastructure
                </span>
              </div>

              <span className="h-1 w-1 rounded-full bg-white/10" />

              <div className="flex items-center gap-2">
                <Eye
                  size={13}
                  className="text-emerald-400/55"
                  strokeWidth={1.6}
                />

                <span className="text-[9px] text-white/25">
                  Privacy first
                </span>
              </div>

              <span className="h-1 w-1 rounded-full bg-white/10" />

              <div className="flex items-center gap-2">
                <Check
                  size={13}
                  className="text-emerald-400/55"
                  strokeWidth={1.6}
                />

                <span className="text-[9px] text-white/25">
                  Real-time intelligence
                </span>
              </div>
            </div>
          </div>

          {/* Right — Financial Intelligence Panel */}
          <div className="reveal relative [animation-delay:180ms]">
            <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0a1017]/90 shadow-[0_40px_120px_rgba(0,0,0,0.42)]">
              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]" />

                    <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-white/25">
                      Portfolio intelligence
                    </span>
                  </div>

                  <p className="mt-2 text-[10px] text-white/15">
                    Live overview · USD
                  </p>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 text-[7px] text-white/25"
                >
                  1Y
                  <ChevronDown size={9} />
                </button>
              </div>

              {/* Main balance */}
              <div className="px-5 pt-6">
                <p className="text-[9px] text-white/20">
                  Total portfolio value
                </p>

                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.06em] text-white/90">
                    $284,920
                  </span>

                  <span className="text-base text-white/20">
                    .48
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[7px] font-bold text-emerald-300/70">
                    +18.42%
                  </span>

                  <span className="text-[8px] text-white/15">
                    vs. previous period
                  </span>
                </div>
              </div>

              {/* Chart */}
              <div className="px-5 pt-7">
                <div className="h-[180px] sm:h-[210px]">
                  <PortfolioChart />
                </div>

                <div className="mt-1 flex justify-between text-[7px] text-white/12">
                  <span>JAN</span>
                  <span>MAR</span>
                  <span>MAY</span>
                  <span>JUL</span>
                  <span>SEP</span>
                  <span>NOV</span>
                </div>
              </div>

              {/* Bottom metrics */}
              <div className="mt-5 grid grid-cols-3 border-t border-white/[0.055]">
                {[
                  ["Today", "+$3,842"],
                  ["Risk", "Moderate"],
                  ["Cash", "$18.4K"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`px-4 py-4 ${
                      index !== 2
                        ? "border-r border-white/[0.055]"
                        : ""
                    }`}
                  >
                    <p className="text-[7px] uppercase tracking-[0.12em] text-white/15">
                      {label}
                    </p>

                    <p
                      className={`mt-1.5 text-[10px] font-semibold ${
                        label === "Today"
                          ? "text-emerald-300/65"
                          : "text-white/50"
                      }`}
                    >
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Small market signal */}
            <div className="absolute -bottom-5 -left-5 hidden w-[180px] rounded-xl border border-white/[0.07] bg-[#0b1118]/95 p-3 shadow-[0_25px_70px_rgba(0,0,0,0.4)] backdrop-blur-xl xl:block">
              <div className="flex items-center justify-between">
                <span className="text-[7px] uppercase tracking-[0.12em] text-white/20">
                  Market signal
                </span>

                <TrendingUp
                  size={12}
                  className="text-emerald-300/60"
                />
              </div>

              <p className="mt-1.5 text-[10px] font-semibold text-white/60">
                Momentum broadening
              </p>

              <div className="mt-2 flex items-center gap-2">
                <MiniChart
                  values={[12, 14, 11, 18, 16, 22, 27, 24]}
                />

                <span className="text-[8px] font-semibold text-emerald-300/60">
                  +4.2%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market ticker */}
      <MarketTicker />

      {/* Lower proof / data strip */}
      <div className="section-container">
        <div className="grid border-b border-white/[0.055] sm:grid-cols-3">
          {[
            {
              icon: CircleDollarSign,
              value: "$2.4B+",
              label: "Assets tracked",
            },
            {
              icon: BarChart3,
              value: "18K+",
              label: "Active investors",
            },
            {
              icon: Layers3,
              value: "24/7",
              label: "Market monitoring",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`flex items-center gap-4 py-7 ${
                  index !== 0
                    ? "border-t border-white/[0.055] sm:border-l sm:border-t-0 sm:pl-7"
                    : ""
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.018] text-emerald-300/45">
                  <Icon size={15} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-lg font-semibold tracking-[-0.04em] text-white/70">
                    {item.value}
                  </p>

                  <p className="mt-0.5 text-[8px] uppercase tracking-[0.14em] text-white/15">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}