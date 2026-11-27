"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  CircleAlert,
  Gauge,
  LineChart,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

type Insight = {
  id: string;
  category: string;
  title: string;
  description: string;
  impact: string;
  impactLabel: string;
  icon: React.ElementType;
  accent: "emerald" | "blue" | "amber";
};

const insights: Insight[] = [
  {
    id: "performance",
    category: "Portfolio performance",
    title: "Your portfolio gained 8.4% this quarter.",
    description:
      "Returns are being driven by technology and large-cap exposure, while defensive positions are keeping volatility contained.",
    impact: "+8.4%",
    impactLabel: "Quarterly return",
    icon: TrendingUp,
    accent: "emerald",
  },
  {
    id: "risk",
    category: "Risk signal",
    title: "Technology exposure is slightly above target.",
    description:
      "Your technology allocation is currently 4.7% above your preferred risk profile. A small rebalance could improve diversification.",
    impact: "4.7%",
    impactLabel: "Above target",
    icon: CircleAlert,
    accent: "amber",
  },
  {
    id: "opportunity",
    category: "Opportunity",
    title: "Your cash position has room to work harder.",
    description:
      "With 12% of the portfolio currently held in cash, a gradual allocation could increase long-term capital efficiency.",
    impact: "12%",
    impactLabel: "Cash allocation",
    icon: Wallet,
    accent: "blue",
  },
];

const exposure = [
  { label: "Technology", value: 38, target: 33 },
  { label: "Healthcare", value: 17, target: 18 },
  { label: "Financials", value: 14, target: 15 },
  { label: "Consumer", value: 12, target: 12 },
  { label: "Other", value: 19, target: 22 },
];

const signalData = [
  {
    label: "Diversification",
    value: 84,
    status: "Strong",
  },
  {
    label: "Risk alignment",
    value: 76,
    status: "Healthy",
  },
  {
    label: "Liquidity",
    value: 91,
    status: "Excellent",
  },
];

function AccentIcon({
  accent,
  icon: Icon,
}: {
  accent: Insight["accent"];
  icon: React.ElementType;
}) {
  const classes = {
    emerald:
      "border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/70",
    blue: "border-blue-400/10 bg-blue-400/[0.06] text-blue-300/70",
    amber:
      "border-amber-400/10 bg-amber-400/[0.06] text-amber-300/70",
  };

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${classes[accent]}`}
    >
      <Icon size={16} strokeWidth={1.5} />
    </div>
  );
}

function SignalRing({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (value / 100) * circumference;

  return (
    <div className="relative flex h-[104px] w-[104px] items-center justify-center">
      <svg
        viewBox="0 0 96 96"
        className="absolute inset-0 h-full w-full -rotate-90"
      >
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="5"
        />

        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke="#34d399"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      <div className="relative text-center">
        <p className="text-xl font-semibold tracking-[-0.06em] text-white/85">
          {value}
        </p>

        <p className="mt-0.5 text-[7px] text-white/20">
          {label}
        </p>
      </div>
    </div>
  );
}

function ExposureBars() {
  return (
    <div className="space-y-4">
      {exposure.map((item) => {
        const difference = item.value - item.target;

        return (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[8px] font-medium text-white/35">
                {item.label}
              </span>

              <div className="flex items-center gap-2">
                <span className="text-[8px] text-white/45">
                  {item.value}%
                </span>

                {difference !== 0 && (
                  <span
                    className={`text-[7px] ${
                      difference > 0
                        ? "text-amber-300/50"
                        : "text-white/15"
                    }`}
                  >
                    {difference > 0 ? "+" : ""}
                    {difference}%
                  </span>
                )}
              </div>
            </div>

            <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white/15"
                style={{
                  width: `${item.target}%`,
                }}
              />

              <div
                className={`absolute inset-y-0 left-0 rounded-full ${
                  difference > 0
                    ? "bg-amber-300/55"
                    : "bg-emerald-300/55"
                }`}
                style={{
                  width: `${item.value}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MiniPerformanceChart() {
  const values = [
    24, 27, 25, 30, 28, 33, 32, 38, 35, 41, 43, 40, 46, 49,
  ];

  const width = 560;
  const height = 180;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x =
        (index / (values.length - 1)) * width;

      const y =
        height -
        ((value - min) / range) *
          (height - 28) -
        14;

      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient
          id="insightChartFill"
          x1="0"
          x2="0"
          y1="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#34d399"
            stopOpacity="0.16"
          />

          <stop
            offset="100%"
            stopColor="#34d399"
            stopOpacity="0"
          />
        </linearGradient>

        <linearGradient
          id="insightChartLine"
          x1="0"
          x2="1"
          y1="0"
          y2="0"
        >
          <stop
            offset="0%"
            stopColor="#60a5fa"
          />

          <stop
            offset="100%"
            stopColor="#34d399"
          />
        </linearGradient>
      </defs>

      {[0, 1, 2].map((line) => {
        const y = 28 + line * 58;

        return (
          <line
            key={line}
            x1="0"
            y1={y}
            x2={width}
            y2={y}
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={areaPoints}
        fill="url(#insightChartFill)"
      />

      <polyline
        points={points}
        fill="none"
        stroke="url(#insightChartLine)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {values.map((value, index) => {
        if (index !== values.length - 1) {
          return null;
        }

        const x =
          (index / (values.length - 1)) * width;

        const y =
          height -
          ((value - min) / range) *
            (height - 28) -
          14;

        return (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="#08100d"
              stroke="#6ee7b7"
              strokeWidth="1.5"
            />

            <circle
              cx={x}
              cy={y}
              r="2.5"
              fill="#6ee7b7"
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function InsightsSection() {
  const [activeInsight, setActiveInsight] =
    useState("performance");

  const selectedInsight =
    insights.find(
      (insight) => insight.id === activeInsight,
    ) ?? insights[0];

  return (
    <section
      id="insights"
      className="relative py-24 sm:py-32"
    >
      <div className="section-container">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300/50">
              <span className="h-px w-6 bg-blue-400/45" />
              Intelligent insights
            </div>

            <h2 className="mt-5 max-w-3xl text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-white/95">
              Know what your
              <br />
              <span className="green-text">
                portfolio is telling you.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-white/35 sm:text-[15px] sm:leading-8">
              NOVA turns portfolio data into clear signals, so
              you can understand what changed, why it matters,
              and where attention may be needed.
            </p>
          </div>
        </div>

        {/* Intelligence overview */}
        <div className="mt-14 grid gap-3 lg:grid-cols-[1.4fr_0.8fr]">
          {/* Main insight */}
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b1118]/90">
            <div className="pointer-events-none absolute -right-32 -top-32 h-[380px] w-[380px] rounded-full bg-emerald-400/[0.035] blur-[120px]" />

            <div className="relative p-5 sm:p-7">
              <div className="flex items-start justify-between gap-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/65">
                    <BrainCircuit
                      size={16}
                      strokeWidth={1.5}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-emerald-300/45">
                        Portfolio intelligence
                      </span>

                      <span className="flex items-center gap-1 text-[7px] text-white/15">
                        <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                        Updated moments ago
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.05em] text-white/80 sm:text-2xl">
                      Your portfolio is in a healthy position.
                    </h3>
                  </div>
                </div>

                <div className="hidden items-center gap-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/[0.025] px-2.5 py-1.5 sm:flex">
                  <ShieldCheck
                    size={10}
                    className="text-emerald-300/55"
                  />

                  <span className="text-[7px] font-semibold text-emerald-300/45">
                    Low concern
                  </span>
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/[0.05] bg-white/[0.015] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[7px] text-white/20">
                      Portfolio return
                    </span>

                    <TrendingUp
                      size={11}
                      className="text-emerald-300/50"
                    />
                  </div>

                  <p className="mt-2 text-xl font-semibold tracking-[-0.06em] text-white/75">
                    +18.42%
                  </p>

                  <p className="mt-1 text-[7px] text-emerald-300/40">
                    Above benchmark
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.05] bg-white/[0.015] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[7px] text-white/20">
                      Risk score
                    </span>

                    <Gauge
                      size={11}
                      className="text-blue-300/50"
                    />
                  </div>

                  <p className="mt-2 text-xl font-semibold tracking-[-0.06em] text-white/75">
                    42
                    <span className="ml-1 text-[9px] text-white/20">
                      / 100
                    </span>
                  </p>

                  <p className="mt-1 text-[7px] text-blue-300/40">
                    Moderate
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.05] bg-white/[0.015] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[7px] text-white/20">
                      Health score
                    </span>

                    <Sparkles
                      size={11}
                      className="text-emerald-300/50"
                    />
                  </div>

                  <p className="mt-2 text-xl font-semibold tracking-[-0.06em] text-white/75">
                    87
                    <span className="ml-1 text-[9px] text-white/20">
                      / 100
                    </span>
                  </p>

                  <p className="mt-1 text-[7px] text-emerald-300/40">
                    Strong position
                  </p>
                </div>
              </div>

              {/* Chart */}
              <div className="mt-3 rounded-2xl border border-white/[0.05] bg-white/[0.012] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[7px] text-white/15">
                      Portfolio momentum
                    </p>

                    <p className="mt-1 text-[9px] text-white/35">
                      Last 90 days
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/70 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />

                    <span className="text-[7px] text-white/20">
                      Performance
                    </span>
                  </div>
                </div>

                <div className="mt-5 h-[145px] sm:h-[165px]">
                  <MiniPerformanceChart />
                </div>

                <div className="mt-2 flex justify-between text-[7px] text-white/12">
                  <span>90d ago</span>
                  <span>60d</span>
                  <span>30d</span>
                  <span>Today</span>
                </div>
              </div>

              {/* Recommendation */}
              <div className="mt-3 rounded-2xl border border-emerald-400/[0.08] bg-emerald-400/[0.018] p-4 sm:p-5">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/10 bg-emerald-400/[0.045] text-emerald-300/55">
                    <Sparkles
                      size={13}
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[8px] font-semibold text-emerald-300/50">
                      NOVA recommendation
                    </p>

                    <p className="mt-1.5 text-[9px] leading-5 text-white/30 sm:text-[10px]">
                      Consider reducing technology exposure by
                      4–6% over time and redirecting part of the
                      allocation toward diversified sectors.
                    </p>

                    <button
                      type="button"
                      className="group mt-3 flex items-center gap-1.5 text-[8px] font-semibold text-white/30 transition-colors hover:text-emerald-300"
                    >
                      Review recommendation
                      <ArrowRight
                        size={10}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Health panel */}
          <div className="rounded-[26px] border border-white/[0.07] bg-white/[0.015] p-5 sm:p-7">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-white/20">
                  Portfolio health
                </span>

                <h3 className="mt-2 text-lg font-semibold tracking-[-0.05em] text-white/65">
                  Strong fundamentals.
                </h3>
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-white/25">
                <ShieldCheck size={14} />
              </div>
            </div>

            <div className="mt-7 flex justify-center">
              <SignalRing
                value={87}
                label="Health score"
              />
            </div>

            <div className="mt-7 space-y-3">
              {signalData.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] text-white/25">
                      {signal.label}
                    </span>

                    <span className="text-[7px] font-semibold text-emerald-300/45">
                      {signal.status}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                      <div
                        className="h-full rounded-full bg-emerald-400/55"
                        style={{
                          width: `${signal.value}%`,
                        }}
                      />
                    </div>

                    <span className="w-6 text-right text-[7px] text-white/20">
                      {signal.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-blue-400/[0.07] bg-blue-400/[0.018] p-3">
              <LineChart
                size={12}
                className="mt-0.5 shrink-0 text-blue-300/45"
              />

              <p className="text-[7px] leading-4 text-white/20">
                Your current allocation is diversified enough to
                absorb moderate market volatility without
                materially changing your long-term plan.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive insight cards */}
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {insights.map((insight) => {
            const Icon = insight.icon;
            const active =
              activeInsight === insight.id;

            return (
              <button
                key={insight.id}
                type="button"
                onClick={() =>
                  setActiveInsight(insight.id)
                }
                className={`group rounded-[24px] border p-5 text-left transition-all duration-300 sm:p-6 ${
                  active
                    ? "border-white/[0.11] bg-white/[0.03]"
                    : "border-white/[0.06] bg-white/[0.012] hover:border-white/[0.1] hover:bg-white/[0.025]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <AccentIcon
                    accent={insight.accent}
                    icon={Icon}
                  />

                  <ChevronRight
                    size={13}
                    className={`mt-2 text-white/10 transition-all duration-300 ${
                      active
                        ? "translate-x-0.5 text-white/30"
                        : "group-hover:translate-x-0.5 group-hover:text-white/25"
                    }`}
                  />
                </div>

                <div className="mt-6">
                  <p className="text-[7px] font-semibold uppercase tracking-[0.14em] text-white/15">
                    {insight.category}
                  </p>

                  <h3 className="mt-2 max-w-sm text-[15px] font-semibold leading-6 tracking-[-0.03em] text-white/65">
                    {insight.title}
                  </h3>

                  <p className="mt-3 text-[8px] leading-5 text-white/20">
                    {insight.description}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-white/[0.05] pt-4">
                  <div>
                    <p className="text-[7px] text-white/15">
                      {insight.impactLabel}
                    </p>

                    <p
                      className={`mt-1 text-lg font-semibold tracking-[-0.05em] ${
                        insight.accent === "emerald"
                          ? "text-emerald-300/65"
                          : insight.accent === "blue"
                            ? "text-blue-300/60"
                            : "text-amber-300/60"
                      }`}
                    >
                      {insight.impact}
                    </p>
                  </div>

                  <span className="text-[7px] font-semibold text-white/15 transition-colors group-hover:text-white/30">
                    Explore
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom action strip */}
        <div className="relative mt-5 overflow-hidden rounded-[22px] border border-white/[0.06] bg-white/[0.015] px-5 py-5 sm:px-7">
          <div className="pointer-events-none absolute right-[-80px] top-[-100px] h-[240px] w-[240px] rounded-full bg-blue-400/[0.025] blur-[90px]" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/25">
                <CircleAlert size={13} />
              </div>

              <div>
                <p className="text-[9px] font-semibold text-white/45">
                  One thing worth watching
                </p>

                <p className="mt-1 max-w-2xl text-[8px] leading-5 text-white/20">
                  Technology remains your largest concentration.
                  It&apos;s not outside your acceptable range, but
                  bringing it closer to your target could improve
                  portfolio balance.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="group flex shrink-0 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-2.5 text-[8px] font-semibold text-white/35 transition-all duration-300 hover:border-emerald-400/20 hover:bg-emerald-400/[0.03] hover:text-emerald-300"
            >
              View allocation
              <ArrowUpRight
                size={11}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-4 flex items-center gap-2 text-[7px] text-white/12">
          <Check size={10} />
          Insights are generated from simulated portfolio data for
          demonstration purposes.
        </div>
      </div>
    </section>
  );
}