"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  CircleDollarSign,
  MoreHorizontal,
  PieChart,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

type Timeframe = "1D" | "1W" | "1M" | "1Y";

const timeframeData: Record<
  Timeframe,
  {
    performance: string;
    change: string;
    positive: boolean;
    values: number[];
    labels: string[];
  }
> = {
  "1D": {
    performance: "+2.84%",
    change: "+$3,842.18",
    positive: true,
    values: [
      58, 61, 59, 64, 62, 67, 65, 70, 68, 74, 72, 78, 76, 82, 80, 87,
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
      "16:30",
      "Close",
    ],
  },

  "1W": {
    performance: "+4.62%",
    change: "+$12,580.42",
    positive: true,
    values: [
      42, 48, 45, 54, 51, 59, 56, 63, 61, 68, 64, 73, 70, 78, 75, 84,
    ],
    labels: ["Mon", "Mon", "Tue", "Tue", "Wed", "Wed", "Thu", "Thu", "Fri", "Fri"],
  },

  "1M": {
    performance: "+7.18%",
    change: "+$19,042.76",
    positive: true,
    values: [
      32, 38, 35, 44, 41, 49, 46, 55, 51, 59, 56, 66, 63, 72, 69, 81,
    ],
    labels: [
      "Nov 1",
      "Nov 3",
      "Nov 5",
      "Nov 7",
      "Nov 9",
      "Nov 11",
      "Nov 13",
      "Nov 15",
      "Nov 17",
      "Nov 19",
      "Nov 21",
      "Nov 23",
    ],
  },

  "1Y": {
    performance: "+18.42%",
    change: "+$44,290.14",
    positive: true,
    values: [
      24, 28, 26, 34, 31, 39, 36, 45, 42, 51, 48, 58, 55, 65, 61, 74, 70,
      82, 78, 91,
    ],
    labels: [
      "Dec",
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
    ],
  },
};

const allocation = [
  {
    name: "US Equities",
    symbol: "Stocks",
    value: "$119,666.60",
    percentage: 42,
    color: "#34d399",
  },
  {
    name: "Global ETFs",
    symbol: "ETFs",
    value: "$79,777.73",
    percentage: 28,
    color: "#60a5fa",
  },
  {
    name: "Government Bonds",
    symbol: "Bonds",
    value: "$51,285.69",
    percentage: 18,
    color: "#818cf8",
  },
  {
    name: "Cash",
    symbol: "Cash",
    value: "$34,190.46",
    percentage: 12,
    color: "#475569",
  },
];

const holdings = [
  {
    name: "Apple Inc.",
    ticker: "AAPL",
    shares: "84 shares",
    price: "$228.32",
    value: "$19,178.88",
    change: "+2.84%",
    positive: true,
    icon: "A",
    iconClass: "bg-white/[0.08] text-white/70",
  },
  {
    name: "NVIDIA",
    ticker: "NVDA",
    shares: "42 shares",
    price: "$142.65",
    value: "$5,991.30",
    change: "+4.21%",
    positive: true,
    icon: "N",
    iconClass: "bg-emerald-400/10 text-emerald-300",
  },
  {
    name: "Microsoft",
    ticker: "MSFT",
    shares: "36 shares",
    price: "$417.28",
    value: "$15,022.08",
    change: "+1.18%",
    positive: true,
    icon: "M",
    iconClass: "bg-blue-400/10 text-blue-300",
  },
  {
    name: "Vanguard S&P 500",
    ticker: "VOO",
    shares: "96 shares",
    price: "$548.42",
    value: "$52,648.32",
    change: "+0.94%",
    positive: true,
    icon: "V",
    iconClass: "bg-indigo-400/10 text-indigo-300",
  },
];

function PerformanceChart({
  values,
  positive,
}: {
  values: number[];
  positive: boolean;
}) {
  const width = 900;
  const height = 330;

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

  const lastX = width;

  const lastY =
    height -
    ((lastValue - min) / range) * (height - 46) -
    23;

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="none"
      role="img"
      aria-label="Portfolio performance chart"
    >
      <defs>
        <linearGradient
          id="portfolioAreaGradient"
          x1="0"
          x2="0"
          y1="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor={positive ? "#34d399" : "#f87171"}
            stopOpacity="0.22"
          />

          <stop
            offset="100%"
            stopColor={positive ? "#34d399" : "#f87171"}
            stopOpacity="0"
          />
        </linearGradient>

        <filter id="portfolioLineGlow">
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

      {/* Horizontal grid */}
      {[0, 1, 2, 3, 4].map((line) => {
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

      {/* Vertical grid */}
      {[0, 1, 2, 3, 4, 5].map((line) => {
        const x = (width / 5) * line;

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

      {/* Area */}
      <polygon
        points={areaPoints}
        fill="url(#portfolioAreaGradient)"
      />

      {/* Glow line */}
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#34d399" : "#f87171"}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.12"
        filter="url(#portfolioLineGlow)"
      />

      {/* Main line */}
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#34d399" : "#f87171"}
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Endpoint */}
      <circle
        cx={lastX}
        cy={lastY}
        r="7"
        fill="#07100c"
        stroke={positive ? "#6ee7b7" : "#fca5a5"}
        strokeWidth="2"
      />

      <circle
        cx={lastX}
        cy={lastY}
        r="3"
        fill={positive ? "#6ee7b7" : "#fca5a5"}
      />
    </svg>
  );
}

function AllocationRing() {
  const segments = [
    {
      percentage: 42,
      color: "#34d399",
    },
    {
      percentage: 28,
      color: "#60a5fa",
    },
    {
      percentage: 18,
      color: "#818cf8",
    },
    {
      percentage: 12,
      color: "#475569",
    },
  ];

  let current = 0;

  const gradientParts = segments.map((segment) => {
    const start = current;
    const end = current + segment.percentage;
    current = end;

    return `${segment.color} ${start}% ${end}%`;
  });

  return (
    <div
      className="relative flex h-[185px] w-[185px] items-center justify-center rounded-full"
      style={{
        background: `conic-gradient(${gradientParts.join(", ")})`,
      }}
    >
      <div className="absolute inset-[18px] flex flex-col items-center justify-center rounded-full border border-white/[0.04] bg-[#0b1118]">
        <span className="text-[9px] text-white/25">
          Total portfolio
        </span>

        <span className="mt-1 text-xl font-semibold tracking-[-0.06em] text-white/85">
          $284.9K
        </span>

        <span className="mt-1 flex items-center gap-1 text-[8px] font-medium text-emerald-300/60">
          <TrendingUp size={9} />
          +18.42% YTD
        </span>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  change,
  positive = true,
  icon,
}: {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div className="group rounded-2xl border border-white/[0.06] bg-white/[0.018] p-4 transition-all duration-300 hover:border-white/[0.1] hover:bg-white/[0.025]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[8px] font-medium text-white/25 sm:text-[9px]">
            {label}
          </p>

          <p className="mt-2 text-xl font-semibold tracking-[-0.06em] text-white/90">
            {value}
          </p>

          <div
            className={`mt-1.5 flex items-center gap-1 text-[8px] font-medium ${
              positive
                ? "text-emerald-300/65"
                : "text-red-300/60"
            }`}
          >
            {positive ? (
              <ArrowUpRight size={10} />
            ) : (
              <ArrowDownRight size={10} />
            )}

            {change}
          </div>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.02] text-white/25 transition-colors duration-300 group-hover:text-emerald-300/60">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  const [timeframe, setTimeframe] =
    useState<Timeframe>("1Y");

  const activeData = timeframeData[timeframe];

  const chartLabels = useMemo(() => {
    return activeData.labels;
  }, [activeData.labels]);

  return (
    <section
      id="portfolio"
      className="relative py-24 sm:py-32"
    >
      <div className="section-container">
        {/* Section heading */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/55">
              <span className="h-px w-6 bg-emerald-400/50" />
              Portfolio experience
            </div>

            <h2 className="mt-5 max-w-3xl text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-white/95">
              Your money,
              <br />
              <span className="green-text">
                understood at a glance.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-white/35 sm:text-[15px] sm:leading-8">
              A clear view of performance, allocation, and position —
              without the noise of traditional investing platforms.
            </p>
          </div>
        </div>

        {/* Main dashboard */}
        <div className="relative mt-14 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0b1118]/90 shadow-[0_45px_140px_rgba(0,0,0,0.32)] backdrop-blur-2xl sm:rounded-[34px]">
          {/* Dashboard top bar */}
          <div className="flex min-h-[58px] items-center justify-between gap-4 border-b border-white/[0.06] px-4 sm:px-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400/[0.07] text-emerald-300/70">
                <Wallet size={14} strokeWidth={1.6} />
              </div>

              <div>
                <p className="text-[9px] font-semibold text-white/65">
                  Portfolio
                </p>

                <p className="hidden text-[7px] text-white/20 sm:block">
                  Personal investment overview
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="hidden items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.018] px-2.5 py-2 text-[8px] text-white/30 transition-all duration-300 hover:border-white/[0.12] hover:text-white/55 sm:flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
                Live data
              </button>

              <button
                type="button"
                aria-label="More portfolio options"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.018] text-white/25 transition-colors hover:text-white/60"
              >
                <MoreHorizontal size={15} />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-7">
            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <MetricCard
                label="Total balance"
                value="$284,920"
                change="+18.42% YTD"
                icon={
                  <CircleDollarSign
                    size={14}
                    strokeWidth={1.5}
                  />
                }
              />

              <MetricCard
                label="Today's return"
                value="+$3,842"
                change="+2.84% today"
                icon={
                  <TrendingUp
                    size={14}
                    strokeWidth={1.5}
                  />
                }
              />

              <MetricCard
                label="Total return"
                value="+$44,290"
                change="Since inception"
                icon={
                  <BarChart3
                    size={14}
                    strokeWidth={1.5}
                  />
                }
              />

              <MetricCard
                label="Risk level"
                value="Moderate"
                change="12.4% volatility"
                icon={
                  <PieChart
                    size={14}
                    strokeWidth={1.5}
                  />
                }
              />
            </div>

            {/* Chart + allocation */}
            <div className="mt-3 grid gap-3 lg:grid-cols-[1.65fr_0.75fr]">
              {/* Chart */}
              <div className="min-w-0 rounded-[22px] border border-white/[0.06] bg-white/[0.015] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[9px] font-medium text-white/25">
                        Portfolio performance
                      </p>

                      <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
                      <span className="text-2xl font-semibold tracking-[-0.065em] text-white/90 sm:text-3xl">
                        $284,920.48
                      </span>

                      <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-300/65">
                        <TrendingUp size={10} />
                        {activeData.performance}
                      </span>
                    </div>

                    <p className="mt-1 text-[8px] text-white/20">
                      {activeData.change} over selected period
                    </p>
                  </div>

                  {/* Timeframe */}
                  <div className="flex items-center rounded-lg border border-white/[0.06] bg-white/[0.018] p-1">
                    {(
                      Object.keys(
                        timeframeData,
                      ) as Timeframe[]
                    ).map((range) => {
                      const active =
                        timeframe === range;

                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() =>
                            setTimeframe(range)
                          }
                          className={`rounded-md px-2.5 py-1.5 text-[8px] font-semibold transition-all duration-300 sm:px-3 ${
                            active
                              ? "bg-emerald-400/[0.09] text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.06)]"
                              : "text-white/20 hover:text-white/50"
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-7 h-[250px] w-full sm:h-[310px]">
                  <PerformanceChart
                    values={activeData.values}
                    positive={activeData.positive}
                  />
                </div>

                <div className="mt-1 flex justify-between text-[7px] text-white/15 sm:text-[8px]">
                  {chartLabels
                    .filter(
                      (_, index) =>
                        index %
                          Math.max(
                            1,
                            Math.floor(
                              chartLabels.length / 6,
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
              </div>

              {/* Allocation */}
              <div className="rounded-[22px] border border-white/[0.06] bg-white/[0.015] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-medium text-white/25">
                      Asset allocation
                    </p>

                    <p className="mt-1 text-[8px] text-white/15">
                      Current portfolio mix
                    </p>
                  </div>

                  <button
                    type="button"
                    className="flex items-center gap-1 text-[8px] font-medium text-white/20 transition-colors hover:text-white/50"
                  >
                    Details
                    <ArrowUpRight size={10} />
                  </button>
                </div>

                <div className="mt-5 flex justify-center">
                  <AllocationRing />
                </div>

                <div className="mt-5 space-y-3">
                  {allocation.map((item) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor:
                                item.color,
                            }}
                          />

                          <span className="truncate text-[8px] text-white/35">
                            {item.name}
                          </span>
                        </div>

                        <span className="shrink-0 text-[8px] font-semibold text-white/55">
                          {item.percentage}%
                        </span>
                      </div>

                      <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/[0.04]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor:
                              item.color,
                            opacity: 0.65,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Holdings */}
            <div className="mt-3 overflow-hidden rounded-[22px] border border-white/[0.06] bg-white/[0.015]">
              <div className="flex items-center justify-between border-b border-white/[0.05] px-4 py-4 sm:px-5">
                <div>
                  <p className="text-[9px] font-medium text-white/30">
                    Top holdings
                  </p>

                  <p className="mt-1 text-[8px] text-white/15">
                    Your largest positions by value
                  </p>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-1 rounded-lg border border-white/[0.06] bg-white/[0.018] px-2.5 py-2 text-[8px] font-medium text-white/25 transition-all hover:border-white/[0.12] hover:text-white/55"
                >
                  View all
                  <ChevronDown size={10} />
                </button>
              </div>

              {/* Desktop header */}
              <div className="hidden grid-cols-[2fr_1fr_1fr_1fr] border-b border-white/[0.04] px-5 py-2.5 text-[7px] font-medium uppercase tracking-[0.14em] text-white/15 sm:grid">
                <span>Asset</span>
                <span>Price</span>
                <span>Value</span>
                <span>Performance</span>
              </div>

              <div>
                {holdings.map((holding) => (
                  <div
                    key={holding.ticker}
                    className="group grid grid-cols-1 gap-3 border-b border-white/[0.04] px-4 py-4 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.015] sm:grid-cols-[2fr_1fr_1fr_1fr] sm:items-center sm:px-5"
                  >
                    {/* Asset */}
                    <div className="flex items-center justify-between gap-3 sm:justify-start">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${holding.iconClass}`}
                        >
                          {holding.icon}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-[9px] font-semibold text-white/65">
                            {holding.name}
                          </p>

                          <div className="mt-0.5 flex items-center gap-2">
                            <span className="text-[7px] font-medium text-white/20">
                              {holding.ticker}
                            </span>

                            <span className="h-0.5 w-0.5 rounded-full bg-white/10" />

                            <span className="text-[7px] text-white/15">
                              {holding.shares}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span
                        className={`text-[8px] font-semibold sm:hidden ${
                          holding.positive
                            ? "text-emerald-300/60"
                            : "text-red-300/60"
                        }`}
                      >
                        {holding.change}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between sm:block">
                      <span className="text-[7px] text-white/15 sm:hidden">
                        Price
                      </span>

                      <span className="text-[8px] font-medium text-white/45">
                        {holding.price}
                      </span>
                    </div>

                    {/* Value */}
                    <div className="flex items-center justify-between sm:block">
                      <span className="text-[7px] text-white/15 sm:hidden">
                        Position value
                      </span>

                      <span className="text-[8px] font-semibold text-white/55">
                        {holding.value}
                      </span>
                    </div>

                    {/* Performance */}
                    <div className="hidden sm:flex sm:items-center sm:gap-1.5">
                      {holding.positive ? (
                        <ArrowUpRight
                          size={10}
                          className="text-emerald-300/55"
                        />
                      ) : (
                        <ArrowDownRight
                          size={10}
                          className="text-red-300/55"
                        />
                      )}

                      <span
                        className={`text-[8px] font-semibold ${
                          holding.positive
                            ? "text-emerald-300/60"
                            : "text-red-300/60"
                        }`}
                      >
                        {holding.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom status bar */}
          <div className="flex flex-col gap-2 border-t border-white/[0.05] px-4 py-3.5 text-[7px] text-white/15 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
              Portfolio data updated moments ago
            </div>

            <span>
              Returns are illustrative and do not represent actual investment
              performance.
            </span>
          </div>
        </div>

        {/* Bottom insight */}
        <div className="mt-5 flex flex-col gap-4 rounded-[22px] border border-emerald-400/[0.08] bg-emerald-400/[0.018] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/[0.07] text-emerald-300/65">
              <TrendingUp
                size={14}
                strokeWidth={1.5}
              />
            </div>

            <div>
              <p className="text-[9px] font-semibold text-white/55">
                Portfolio momentum remains strong
              </p>

              <p className="mt-1 max-w-2xl text-[8px] leading-5 text-white/20 sm:text-[9px]">
                Your portfolio is outperforming its benchmark while
                maintaining a moderate risk profile.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="text-[8px] font-medium text-white/20">
              Benchmark
            </span>

            <span className="text-[9px] font-semibold text-emerald-300/65">
              +14.22%
            </span>

            <span className="h-1 w-1 rounded-full bg-white/10" />

            <span className="text-[9px] font-semibold text-white/45">
              NOVA +18.42%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

