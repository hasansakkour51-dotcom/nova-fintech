"use client";

import { useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bitcoin,
  ChevronDown,
  CircleDollarSign,
  Globe2,
  Info,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type MarketPeriod = "1D" | "1W" | "1M";

const marketPeriods: Record<
  MarketPeriod,
  {
    value: string;
    change: string;
    points: number[];
    labels: string[];
  }
> = {
  "1D": {
    value: "5,842.31",
    change: "+1.24%",
    points: [
      32, 35, 33, 38, 36, 42, 40, 46, 44, 51, 48, 57, 54, 62, 59, 68,
    ],
    labels: [
      "09:30",
      "10:00",
      "10:30",
      "11:00",
      "11:30",
      "12:00",
      "12:30",
      "13:00",
      "13:30",
      "14:00",
      "14:30",
      "15:00",
      "15:30",
      "16:00",
    ],
  },

  "1W": {
    value: "5,842.31",
    change: "+2.76%",
    points: [
      27, 31, 29, 36, 34, 41, 38, 46, 43, 52, 48, 58, 55, 64, 61, 71,
    ],
    labels: [
      "Mon",
      "Mon",
      "Tue",
      "Tue",
      "Wed",
      "Wed",
      "Thu",
      "Thu",
      "Fri",
      "Fri",
    ],
  },

  "1M": {
    value: "5,842.31",
    change: "+5.18%",
    points: [
      21, 25, 23, 31, 28, 37, 34, 42, 39, 49, 45, 56, 52, 63, 59, 72,
    ],
    labels: [
      "Nov 1",
      "Nov 4",
      "Nov 7",
      "Nov 10",
      "Nov 13",
      "Nov 16",
      "Nov 19",
      "Nov 22",
      "Nov 25",
    ],
  },
};

const marketCards = [
  {
    name: "S&P 500",
    ticker: "SPX",
    value: "5,842.31",
    change: "+1.24%",
    positive: true,
    icon: BarChart3,
    accent: "emerald",
    points: [22, 29, 26, 34, 31, 40, 37, 46, 44, 52],
  },
  {
    name: "NASDAQ",
    ticker: "IXIC",
    value: "18,736.44",
    change: "+1.86%",
    positive: true,
    icon: Activity,
    accent: "blue",
    points: [24, 21, 28, 25, 34, 32, 39, 37, 45, 52],
  },
  {
    name: "Gold",
    ticker: "XAU",
    value: "$2,684.20",
    change: "+0.74%",
    positive: true,
    icon: CircleDollarSign,
    accent: "amber",
    points: [29, 31, 28, 34, 33, 37, 35, 40, 39, 43],
  },
  {
    name: "Bitcoin",
    ticker: "BTC",
    value: "$91,482",
    change: "+2.18%",
    positive: true,
    icon: Bitcoin,
    accent: "orange",
    points: [18, 24, 20, 31, 28, 38, 35, 44, 41, 55],
  },
];

const marketMovers = [
  {
    name: "NVIDIA",
    ticker: "NVDA",
    price: "$142.65",
    change: "+4.21%",
    positive: true,
  },
  {
    name: "Amazon",
    ticker: "AMZN",
    price: "$219.84",
    change: "+3.18%",
    positive: true,
  },
  {
    name: "Tesla",
    ticker: "TSLA",
    price: "$341.12",
    change: "+2.76%",
    positive: true,
  },
  {
    name: "UnitedHealth",
    ticker: "UNH",
    price: "$564.38",
    change: "-1.42%",
    positive: false,
  },
];

function MarketChart({
  values,
}: {
  values: number[];
}) {
  const width = 900;
  const height = 280;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y =
        height -
        ((value - min) / range) * (height - 46) -
        23;

      return `${x},${y}`;
    })
    .join(" ");

  const lastValue = values[values.length - 1];

  const lastY =
    height -
    ((lastValue - min) / range) * (height - 46) -
    23;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="none"
      aria-label="S&P 500 market chart"
      role="img"
    >
      <defs>
        <linearGradient
          id="marketAreaFill"
          x1="0"
          x2="0"
          y1="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#60a5fa"
            stopOpacity="0.18"
          />

          <stop
            offset="100%"
            stopColor="#60a5fa"
            stopOpacity="0"
          />
        </linearGradient>

        <filter id="marketGlow">
          <feGaussianBlur
            stdDeviation="3"
            result="blur"
          />

          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {[0, 1, 2, 3].map((line) => {
        const y = 30 + line * 68;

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

      {[0, 1, 2, 3, 4].map((line) => {
        const x = (width / 4) * line;

        return (
          <line
            key={line}
            x1={x}
            y1="0"
            x2={x}
            y2={height}
            stroke="rgba(255,255,255,0.025)"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={`0,${height} ${points} ${width},${height}`}
        fill="url(#marketAreaFill)"
      />

      <polyline
        points={points}
        fill="none"
        stroke="#60a5fa"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.1"
        filter="url(#marketGlow)"
      />

      <polyline
        points={points}
        fill="none"
        stroke="#60a5fa"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx={width}
        cy={lastY}
        r="7"
        fill="#08101a"
        stroke="#93c5fd"
        strokeWidth="2"
      />

      <circle
        cx={width}
        cy={lastY}
        r="2.8"
        fill="#93c5fd"
      />
    </svg>
  );
}

function MiniMarketChart({
  values,
  color,
}: {
  values: number[];
  color: string;
}) {
  const width = 100;
  const height = 30;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y =
        height -
        ((value - min) / range) * (height - 7) -
        3;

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
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccentIcon({
  icon: Icon,
  accent,
}: {
  icon: React.ElementType;
  accent: string;
}) {
  const classes: Record<string, string> = {
    emerald:
      "bg-emerald-400/[0.07] text-emerald-300/70",
    blue:
      "bg-blue-400/[0.07] text-blue-300/70",
    amber:
      "bg-amber-400/[0.07] text-amber-300/70",
    orange:
      "bg-orange-400/[0.07] text-orange-300/70",
  };

  return (
    <div
      className={`flex h-9 w-9 items-center justify-center rounded-xl ${classes[accent]}`}
    >
      <Icon size={15} strokeWidth={1.5} />
    </div>
  );
}

export default function MarketSection() {
  const [period, setPeriod] =
    useState<MarketPeriod>("1D");

  const activePeriod = marketPeriods[period];

  return (
    <section
      id="markets"
      className="relative py-24 sm:py-32"
    >
      <div className="section-container">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300/55">
              <span className="h-px w-6 bg-blue-400/50" />
              Market intelligence
            </div>

            <h2 className="mt-5 max-w-3xl text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-white/95">
              Understand the
              <br />
              <span className="green-text">
                signal behind the noise.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-white/35 sm:text-[15px] sm:leading-8">
              Follow the markets that shape your portfolio with live
              context, meaningful movement, and signals worth paying
              attention to.
            </p>
          </div>
        </div>

        {/* Market cards */}
        <div className="mt-14 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {marketCards.map((market) => {
            const Icon = market.icon;

            const chartColor =
              market.accent === "blue"
                ? "#60a5fa"
                : market.accent === "amber"
                  ? "#fbbf24"
                  : market.accent === "orange"
                    ? "#fb923c"
                    : "#34d399";

            return (
              <div
                key={market.ticker}
                className="group relative overflow-hidden rounded-[22px] border border-white/[0.07] bg-white/[0.018] p-4 transition-all duration-500 hover:-translate-y-0.5 hover:border-white/[0.12] hover:bg-white/[0.025] sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <AccentIcon
                      icon={Icon}
                      accent={market.accent}
                    />

                    <div>
                      <p className="text-[9px] font-semibold text-white/55">
                        {market.name}
                      </p>

                      <p className="mt-0.5 text-[7px] font-medium uppercase tracking-[0.14em] text-white/15">
                        {market.ticker}
                      </p>
                    </div>
                  </div>

                  <span className="flex items-center gap-1 text-[8px] font-semibold text-emerald-300/60">
                    <ArrowUpRight size={10} />
                    {market.change}
                  </span>
                </div>

                <div className="mt-5 flex items-end justify-between gap-3">
                  <span className="text-lg font-semibold tracking-[-0.05em] text-white/80">
                    {market.value}
                  </span>

                  <MiniMarketChart
                    values={market.points}
                    color={chartColor}
                  />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.05] pt-3">
                  <span className="text-[7px] text-white/15">
                    Market open
                  </span>

                  <span className="flex items-center gap-1 text-[7px] text-emerald-300/40">
                    <span className="h-1 w-1 rounded-full bg-emerald-400/70" />
                    Live
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main intelligence area */}
        <div className="mt-3 grid gap-3 lg:grid-cols-[1.65fr_0.85fr]">
          {/* Main chart */}
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b1118]/90 p-5 shadow-[0_35px_100px_rgba(0,0,0,0.18)] sm:p-7">
            <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-[300px] w-[300px] rounded-full bg-blue-400/[0.035] blur-[110px]" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-medium text-white/25">
                    S&P 500
                  </span>

                  <span className="rounded-full border border-blue-400/10 bg-blue-400/[0.04] px-2 py-0.5 text-[7px] font-medium text-blue-300/50">
                    INDEX
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
                  <span className="text-3xl font-semibold tracking-[-0.07em] text-white/90 sm:text-4xl">
                    {activePeriod.value}
                  </span>

                  <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-300/65">
                    <ArrowUpRight size={11} />
                    {activePeriod.change}
                  </span>
                </div>

                <p className="mt-1 text-[8px] text-white/20">
                  S&P 500 Index · Real-time market data
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-white/[0.06] bg-white/[0.018] p-1">
                {(
                  Object.keys(
                    marketPeriods,
                  ) as MarketPeriod[]
                ).map((item) => {
                  const active = period === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setPeriod(item)
                      }
                      className={`rounded-md px-3 py-1.5 text-[8px] font-semibold transition-all duration-300 ${
                        active
                          ? "bg-blue-400/[0.09] text-blue-300"
                          : "text-white/20 hover:text-white/50"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative mt-8 h-[270px] sm:h-[320px]">
              <MarketChart
                values={activePeriod.points}
              />
            </div>

            <div className="mt-1 flex justify-between text-[7px] text-white/15 sm:text-[8px]">
              {activePeriod.labels
                .filter(
                  (_, index) =>
                    index %
                      Math.max(
                        1,
                        Math.floor(
                          activePeriod.labels
                            .length / 6,
                        ),
                      ) ===
                    0,
                )
                .slice(0, 6)
                .map((label, index) => (
                  <span key={`${label}-${index}`}>
                    {label}
                  </span>
                ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/[0.05] bg-white/[0.015] px-3 py-2.5">
                <p className="text-[7px] text-white/15">
                  Open
                </p>

                <p className="mt-1 text-[9px] font-semibold text-white/50">
                  5,774.21
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.05] bg-white/[0.015] px-3 py-2.5">
                <p className="text-[7px] text-white/15">
                  Day high
                </p>

                <p className="mt-1 text-[9px] font-semibold text-white/50">
                  5,861.42
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.05] bg-white/[0.015] px-3 py-2.5">
                <p className="text-[7px] text-white/15">
                  Volume
                </p>

                <p className="mt-1 text-[9px] font-semibold text-white/50">
                  3.42B
                </p>
              </div>
            </div>
          </div>

          {/* Intelligence panel */}
          <div className="relative overflow-hidden rounded-[26px] border border-emerald-400/[0.1] bg-[#0b1118]/90 p-5 shadow-[0_35px_100px_rgba(0,0,0,0.18)] sm:p-7">
            <div className="pointer-events-none absolute right-[-90px] top-[-90px] h-[260px] w-[260px] rounded-full bg-emerald-400/[0.035] blur-[100px]" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/70">
                  <Sparkles
                    size={14}
                    strokeWidth={1.5}
                  />
                </div>

                <div>
                  <p className="text-[9px] font-semibold text-white/55">
                    NOVA intelligence
                  </p>

                  <p className="mt-0.5 text-[7px] text-white/20">
                    Market context
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-emerald-400/10 bg-emerald-400/[0.04] px-2 py-1 text-[7px] font-medium text-emerald-300/50">
                Updated now
              </span>
            </div>

            <div className="relative mt-8">
              <p className="text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.06em] text-white/88">
                Momentum is
                <br />
                <span className="text-emerald-300/85">
                  broadening.
                </span>
              </p>

              <p className="mt-4 text-[10px] leading-6 text-white/30">
                Large-cap technology continues to lead, while
                gains are beginning to spread across financials,
                industrials, and consumer sectors.
              </p>
            </div>

            {/* Signal */}
            <div className="mt-7 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[8px] text-white/25">
                  Market breadth
                </span>

                <span className="text-[8px] font-semibold text-emerald-300/60">
                  Positive
                </span>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-emerald-400/30 to-emerald-400/80" />
              </div>

              <div className="mt-2 flex justify-between text-[7px] text-white/15">
                <span>Weak</span>
                <span>Neutral</span>
                <span>Strong</span>
              </div>
            </div>

            {/* Key signals */}
            <div className="mt-3 space-y-2">
              {[
                {
                  label: "Tech leadership",
                  value: "Strong",
                  icon: TrendingUp,
                },
                {
                  label: "Volatility",
                  value: "Contained",
                  icon: Activity,
                },
                {
                  label: "Investor sentiment",
                  value: "Constructive",
                  icon: Globe2,
                },
              ].map((signal) => {
                const Icon = signal.icon;

                return (
                  <div
                    key={signal.label}
                    className="flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.012] px-3 py-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        size={12}
                        className="text-emerald-300/45"
                        strokeWidth={1.5}
                      />

                      <span className="text-[8px] text-white/30">
                        {signal.label}
                      </span>
                    </div>

                    <span className="text-[8px] font-medium text-white/50">
                      {signal.value}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-blue-400/[0.08] bg-blue-400/[0.018] px-3 py-3">
              <Info
                size={11}
                className="mt-0.5 shrink-0 text-blue-300/40"
              />

              <p className="text-[7px] leading-5 text-white/20">
                Market intelligence is informational and does not
                constitute financial advice.
              </p>
            </div>
          </div>
        </div>

        {/* Movers */}
        <div className="mt-3 grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[24px] border border-white/[0.06] bg-white/[0.015] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-medium text-white/30">
                  Market movers
                </p>

                <p className="mt-1 text-[8px] text-white/15">
                  Notable price movement today
                </p>
              </div>

              <button
                type="button"
                className="flex items-center gap-1 text-[8px] text-white/20 transition-colors hover:text-white/50"
              >
                View market
                <ArrowUpRight size={10} />
              </button>
            </div>

            <div className="mt-5 space-y-1">
              {marketMovers.map((item) => (
                <div
                  key={item.ticker}
                  className="flex items-center justify-between rounded-xl px-2 py-3 transition-colors duration-300 hover:bg-white/[0.018]"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-[9px] font-bold ${
                        item.positive
                          ? "bg-emerald-400/[0.06] text-emerald-300/60"
                          : "bg-red-400/[0.05] text-red-300/55"
                      }`}
                    >
                      {item.ticker.slice(0, 1)}
                    </div>

                    <div>
                      <p className="text-[9px] font-semibold text-white/55">
                        {item.name}
                      </p>

                      <p className="mt-0.5 text-[7px] text-white/15">
                        {item.ticker}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[9px] font-medium text-white/45">
                      {item.price}
                    </p>

                    <p
                      className={`mt-0.5 flex items-center justify-end gap-0.5 text-[7px] font-semibold ${
                        item.positive
                          ? "text-emerald-300/60"
                          : "text-red-300/55"
                      }`}
                    >
                      {item.positive ? (
                        <ArrowUpRight size={9} />
                      ) : (
                        <ArrowDownRight size={9} />
                      )}

                      {item.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border border-white/[0.06] bg-white/[0.015] p-5 sm:p-6">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-400/[0.025] blur-[80px]" />

            <div className="relative flex h-full flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-2">
                  <Globe2
                    size={13}
                    className="text-blue-300/45"
                  />

                  <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-white/20">
                    Global perspective
                  </span>
                </div>

                <p className="mt-4 max-w-xl text-xl font-semibold leading-[1.15] tracking-[-0.05em] text-white/75 sm:text-2xl">
                  Markets are connected.
                  <br />
                  <span className="text-white/35">
                    Your portfolio should be too.
                  </span>
                </p>

                <p className="mt-3 max-w-lg text-[9px] leading-5 text-white/20">
                  NOVA brings multiple market signals together so you
                  can understand how global movement may influence your
                  portfolio — without switching between platforms.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  ["US", "+1.24%", "Positive"],
                  ["EU", "+0.68%", "Positive"],
                  ["Asia", "+0.92%", "Positive"],
                ].map(([region, change, status]) => (
                  <div
                    key={region}
                    className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-semibold text-white/35">
                        {region}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                    </div>

                    <p className="mt-2 text-[10px] font-semibold text-emerald-300/60">
                      {change}
                    </p>

                    <p className="mt-0.5 text-[7px] text-white/15">
                      {status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-5 flex flex-col gap-3 text-[8px] text-white/15 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-blue-400/60" />
            Market data is simulated for demonstration purposes.
          </div>

          <div className="flex items-center gap-2">
            <span>Last updated</span>
            <span className="text-white/25">
              moments ago
            </span>
            <ChevronDown size={10} />
          </div>
        </div>
      </div>
    </section>
  );
}