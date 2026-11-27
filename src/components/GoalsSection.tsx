"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDollarSign,
  Home,
  Landmark,
  PiggyBank,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

type Goal = {
  id: string;
  title: string;
  description: string;
  current: number;
  target: number;
  percentage: number;
  deadline: string;
  status: string;
  statusLabel: string;
  icon: React.ElementType;
  accent: "emerald" | "blue" | "violet";
};

const goals: Goal[] = [
  {
    id: "home",
    title: "Buy a home",
    description: "Down payment target",
    current: 180000,
    target: 250000,
    percentage: 72,
    deadline: "Jun 2029",
    status: "on-track",
    statusLabel: "On track",
    icon: Home,
    accent: "emerald",
  },
  {
    id: "emergency",
    title: "Emergency fund",
    description: "12 months of expenses",
    current: 18000,
    target: 25000,
    percentage: 72,
    deadline: "Mar 2027",
    status: "on-track",
    statusLabel: "On track",
    icon: PiggyBank,
    accent: "blue",
  },
  {
    id: "retirement",
    title: "Retirement",
    description: "Long-term wealth target",
    current: 420000,
    target: 600000,
    percentage: 70,
    deadline: "Nov 2042",
    status: "ahead",
    statusLabel: "4 months ahead",
    icon: Landmark,
    accent: "violet",
  },
];

const projections = [
  {
    year: "2027",
    value: "$326K",
    marker: "Current trajectory",
  },
  {
    year: "2029",
    value: "$418K",
    marker: "Projected",
  },
  {
    year: "2032",
    value: "$586K",
    marker: "Projected",
  },
  {
    year: "2035",
    value: "$782K",
    marker: "Long-term",
  },
];

function formatCurrency(value: number) {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }

  if (value >= 1000) {
    return `$${Math.round(value / 1000)}K`;
  }

  return `$${value.toLocaleString("en-US")}`;
}

function GoalProgress({
  percentage,
  accent,
}: {
  percentage: number;
  accent: Goal["accent"];
}) {
  const gradient =
    accent === "emerald"
      ? "from-emerald-400/40 to-emerald-300"
      : accent === "blue"
        ? "from-blue-400/40 to-blue-300"
        : "from-violet-400/40 to-violet-300";

  return (
    <div className="relative">
      <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${gradient} shadow-[0_0_16px_rgba(52,211,153,0.08)] transition-all duration-1000`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-2 flex justify-between text-[7px] text-white/15">
        <span>$0</span>
        <span>Target</span>
      </div>
    </div>
  );
}

function GoalCard({
  goal,
  active,
  onClick,
}: {
  goal: Goal;
  active: boolean;
  onClick: () => void;
}) {
  const Icon = goal.icon;

  const iconClasses = {
    emerald:
      "bg-emerald-400/[0.07] text-emerald-300/70 border-emerald-400/10",
    blue:
      "bg-blue-400/[0.07] text-blue-300/70 border-blue-400/10",
    violet:
      "bg-violet-400/[0.07] text-violet-300/70 border-violet-400/10",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group w-full rounded-[22px] border p-4 text-left transition-all duration-400 sm:p-5 ${
        active
          ? "border-white/[0.12] bg-white/[0.035] shadow-[0_20px_70px_rgba(0,0,0,0.18)]"
          : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.1] hover:bg-white/[0.025]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${iconClasses[goal.accent]}`}
        >
          <Icon size={15} strokeWidth={1.5} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold text-white/65">
                {goal.title}
              </p>

              <p className="mt-0.5 text-[7px] text-white/20">
                {goal.description}
              </p>
            </div>

            <span
              className={`shrink-0 rounded-full px-2 py-1 text-[6px] font-semibold ${
                goal.status === "ahead"
                  ? "bg-violet-400/[0.07] text-violet-300/60"
                  : "bg-emerald-400/[0.06] text-emerald-300/55"
              }`}
            >
              {goal.statusLabel}
            </span>
          </div>

          <div className="mt-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <span className="text-lg font-semibold tracking-[-0.05em] text-white/80">
                  {formatCurrency(goal.current)}
                </span>

                <span className="ml-1.5 text-[8px] text-white/20">
                  / {formatCurrency(goal.target)}
                </span>
              </div>

              <span className="text-[9px] font-semibold text-white/45">
                {goal.percentage}%
              </span>
            </div>

            <div className="mt-2.5">
              <GoalProgress
                percentage={goal.percentage}
                accent={goal.accent}
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/[0.05] pt-3">
            <div className="flex items-center gap-1.5 text-[7px] text-white/20">
              <CalendarDays size={10} />
              Target {goal.deadline}
            </div>

            <ChevronRight
              size={12}
              className={`text-white/15 transition-all duration-300 ${
                active
                  ? "translate-x-0.5 text-white/40"
                  : "group-hover:translate-x-0.5 group-hover:text-white/35"
              }`}
            />
          </div>
        </div>
      </div>
    </button>
  );
}

function ProjectionChart() {
  const width = 900;
  const height = 260;

  const values = [20, 28, 27, 38, 35, 48, 46, 59, 57, 69, 66, 79, 76, 91];

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y =
        height -
        ((value - min) / range) * (height - 44) -
        22;

      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="none"
      aria-label="Projected portfolio growth"
      role="img"
    >
      <defs>
        <linearGradient
          id="goalProjectionFill"
          x1="0"
          x2="0"
          y1="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#34d399"
            stopOpacity="0.18"
          />

          <stop
            offset="100%"
            stopColor="#34d399"
            stopOpacity="0"
          />
        </linearGradient>

        <linearGradient
          id="goalProjectionLine"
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
            offset="65%"
            stopColor="#34d399"
          />

          <stop
            offset="100%"
            stopColor="#6ee7b7"
          />
        </linearGradient>
      </defs>

      {[0, 1, 2, 3].map((line) => {
        const y = 30 + line * 66;

        return (
          <line
            key={line}
            x1="0"
            y1={y}
            x2={width}
            y2={y}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={areaPoints}
        fill="url(#goalProjectionFill)"
      />

      <polyline
        points={points}
        fill="none"
        stroke="url(#goalProjectionLine)"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Milestones */}
      {[4, 8, 12].map((index) => {
        const x =
          (index / (values.length - 1)) * width;

        const y =
          height -
          ((values[index] - min) / range) *
            (height - 44) -
          22;

        return (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="#09110e"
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

export default function GoalsSection() {
  const [activeGoal, setActiveGoal] =
    useState("home");

  const selectedGoal =
    goals.find((goal) => goal.id === activeGoal) ??
    goals[0];

  return (
    <section
      id="goals"
      className="relative py-24 sm:py-32"
    >
      <div className="section-container">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/55">
              <span className="h-px w-6 bg-emerald-400/50" />
              Financial goals
            </div>

            <h2 className="mt-5 max-w-3xl text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-white/95">
              Give your money
              <br />
              <span className="green-text">
                somewhere to go.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-white/35 sm:text-[15px] sm:leading-8">
              Turn long-term ambitions into measurable milestones and
              see whether your current trajectory is actually getting
              you there.
            </p>
          </div>
        </div>

        {/* Main goal workspace */}
        <div className="mt-14 grid gap-3 lg:grid-cols-[0.85fr_1.45fr]">
          {/* Goal list */}
          <div className="space-y-2">
            {goals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                active={activeGoal === goal.id}
                onClick={() =>
                  setActiveGoal(goal.id)
                }
              />
            ))}

            <button
              type="button"
              className="group flex w-full items-center justify-between rounded-[22px] border border-dashed border-white/[0.08] bg-white/[0.01] px-5 py-4 text-left transition-all duration-300 hover:border-emerald-400/20 hover:bg-emerald-400/[0.015]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.06] text-white/25">
                  <Target size={14} />
                </div>

                <div>
                  <p className="text-[9px] font-semibold text-white/35">
                    Add another goal
                  </p>

                  <p className="mt-0.5 text-[7px] text-white/15">
                    Build a plan around what matters next.
                  </p>
                </div>
              </div>

              <ArrowRight
                size={13}
                className="text-white/15 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-emerald-300/60"
              />
            </button>
          </div>

          {/* Goal detail */}
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b1118]/90 shadow-[0_35px_110px_rgba(0,0,0,0.22)]">
            <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-[330px] w-[330px] rounded-full bg-emerald-400/[0.035] blur-[120px]" />

            <div className="relative p-5 sm:p-7">
              {/* Goal heading */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/70">
                    <selectedGoal.icon
                      size={16}
                      strokeWidth={1.5}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-emerald-300/45">
                        Active goal
                      </span>

                      <span className="h-1 w-1 rounded-full bg-white/10" />

                      <span className="text-[8px] text-white/15">
                        {selectedGoal.deadline}
                      </span>
                    </div>

                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.06em] text-white/88 sm:text-3xl">
                      {selectedGoal.title}
                    </h3>

                    <p className="mt-1 text-[9px] text-white/20">
                      {selectedGoal.description}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-400/10 bg-emerald-400/[0.035] px-3 py-2">
                  <p className="text-[7px] uppercase tracking-[0.12em] text-white/20">
                    Status
                  </p>

                  <p className="mt-1 text-[9px] font-semibold text-emerald-300/65">
                    {selectedGoal.statusLabel}
                  </p>
                </div>
              </div>

              {/* Current progress */}
              <div className="mt-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[8px] text-white/20">
                      Current progress
                    </p>

                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-3xl font-semibold tracking-[-0.07em] text-white/90">
                        {formatCurrency(
                          selectedGoal.current,
                        )}
                      </span>

                      <span className="text-[9px] text-white/20">
                        of{" "}
                        {formatCurrency(
                          selectedGoal.target,
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-2xl font-semibold tracking-[-0.06em] text-emerald-300/75">
                      {selectedGoal.percentage}%
                    </span>

                    <p className="mt-0.5 text-[7px] text-white/15">
                      completed
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400/35 via-emerald-400/75 to-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.12)]"
                      style={{
                        width: `${selectedGoal.percentage}%`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between text-[7px] text-white/15">
                    <span>$0</span>
                    <span>
                      {formatCurrency(
                        selectedGoal.target,
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Projection */}
              <div className="mt-3 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[8px] text-white/20">
                      Projected growth
                    </p>

                    <p className="mt-1 text-[11px] font-semibold text-white/60">
                      Your current trajectory
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-emerald-400/[0.08] bg-emerald-400/[0.025] px-2.5 py-1.5">
                    <TrendingUp
                      size={10}
                      className="text-emerald-300/60"
                    />

                    <span className="text-[7px] font-medium text-emerald-300/50">
                      Ahead of schedule
                    </span>
                  </div>
                </div>

                <div className="mt-5 h-[190px] sm:h-[215px]">
                  <ProjectionChart />
                </div>

                <div className="mt-1 grid grid-cols-4 gap-2">
                  {projections.map(
                    (projection) => (
                      <div
                        key={projection.year}
                        className="text-center"
                      >
                        <p className="text-[7px] text-white/15">
                          {projection.year}
                        </p>

                        <p className="mt-1 text-[9px] font-semibold text-white/45">
                          {projection.value}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* Insight */}
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <div className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-3">
                  <p className="text-[7px] text-white/15">
                    Monthly contribution
                  </p>

                  <p className="mt-1.5 text-[11px] font-semibold text-white/55">
                    $2,450
                  </p>

                  <p className="mt-0.5 text-[7px] text-emerald-300/45">
                    +8.2% this year
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-3">
                  <p className="text-[7px] text-white/15">
                    Expected return
                  </p>

                  <p className="mt-1.5 text-[11px] font-semibold text-white/55">
                    7.4%
                  </p>

                  <p className="mt-0.5 text-[7px] text-white/15">
                    Annualized estimate
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-3">
                  <p className="text-[7px] text-white/15">
                    Time remaining
                  </p>

                  <p className="mt-1.5 text-[11px] font-semibold text-white/55">
                    2.6 yrs
                  </p>

                  <p className="mt-0.5 text-[7px] text-emerald-300/45">
                    On track
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom status */}
            <div className="flex items-center gap-2 border-t border-white/[0.05] px-5 py-3.5 text-[7px] text-white/15 sm:px-7">
              <Check
                size={10}
                className="text-emerald-300/50"
              />

              Based on your current contribution rate and projected
              portfolio growth.
            </div>
          </div>
        </div>

        {/* Bottom intelligence strip */}
        <div className="relative mt-5 overflow-hidden rounded-[22px] border border-emerald-400/[0.08] bg-emerald-400/[0.018] px-5 py-5 sm:px-7">
          <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-emerald-400/[0.025] blur-[70px]" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/[0.06] text-emerald-300/60">
                <Sparkles
                  size={14}
                  strokeWidth={1.5}
                />
              </div>

              <div>
                <p className="text-[9px] font-semibold text-white/50">
                  NOVA projection
                </p>

                <p className="mt-1 max-w-2xl text-[8px] leading-5 text-white/20 sm:text-[9px]">
                  You&apos;re currently projected to reach your selected
                  goal approximately 4 months earlier than your original
                  target.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="group flex shrink-0 items-center gap-2 text-[8px] font-semibold text-white/30 transition-colors hover:text-emerald-300"
            >
              Adjust your plan
              <ArrowUpRight
                size={11}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-4 flex items-center gap-2 text-[7px] text-white/12">
          <CircleDollarSign size={10} />
          Projections are illustrative and based on simulated portfolio data.
        </div>
      </div>
    </section>
  );
}