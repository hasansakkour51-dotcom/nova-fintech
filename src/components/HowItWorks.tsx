"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  CircleDollarSign,
  Link2,
  LockKeyhole,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Connect your accounts",
    description:
      "Bring your financial picture together in one secure place. NOVA organizes your accounts, holdings, cash and goals without the noise.",
    icon: Link2,
    accent: "emerald",
  },
  {
    number: "02",
    title: "Understand your position",
    description:
      "See where your money is, how it is performing, and where risk or concentration may be quietly building.",
    icon: ScanSearch,
    accent: "blue",
  },
  {
    number: "03",
    title: "Invest with confidence",
    description:
      "Turn better information into better decisions with clear signals, goal projections and portfolio-aware recommendations.",
    icon: Sparkles,
    accent: "violet",
  },
];

function StepIcon({
  icon: Icon,
  accent,
}: {
  icon: React.ElementType;
  accent: string;
}) {
  const classes =
    accent === "emerald"
      ? "border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/70"
      : accent === "blue"
        ? "border-blue-400/10 bg-blue-400/[0.06] text-blue-300/70"
        : "border-violet-400/10 bg-violet-400/[0.06] text-violet-300/70";

  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${classes}`}
    >
      <Icon size={17} strokeWidth={1.5} />
    </div>
  );
}

function ConnectionVisual() {
  return (
    <div className="relative h-full min-h-[350px] overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b1118]">
      <div className="pointer-events-none absolute left-[-120px] top-[-120px] h-[300px] w-[300px] rounded-full bg-emerald-400/[0.04] blur-[110px]" />

      <div className="relative flex h-full min-h-[350px] items-center justify-center p-8">
        {/* Orbit */}
        <div className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-white/[0.06]" />
        <div className="absolute h-[190px] w-[190px] rounded-full border border-white/[0.05]" />

        {/* Center */}
        <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-[26px] border border-emerald-400/10 bg-[#0d1715] shadow-[0_0_70px_rgba(52,211,153,0.07)]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/[0.07] text-emerald-300/65">
            <WalletCards size={16} strokeWidth={1.5} />
          </div>

          <span className="mt-2 text-[7px] font-semibold tracking-[0.12em] text-white/30">
            NOVA
          </span>
        </div>

        {/* Floating accounts */}
        <div className="absolute left-[12%] top-[25%] flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 backdrop-blur-xl">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-400/[0.07] text-blue-300/50">
            <CircleDollarSign size={11} />
          </div>

          <div>
            <p className="text-[7px] font-semibold text-white/35">
              Brokerage
            </p>

            <p className="text-[6px] text-white/15">
              Connected
            </p>
          </div>

          <Check
            size={9}
            className="text-emerald-300/50"
          />
        </div>

        <div className="absolute right-[9%] top-[33%] flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 backdrop-blur-xl">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-400/[0.07] text-emerald-300/50">
            <BarChart3 size={11} />
          </div>

          <div>
            <p className="text-[7px] font-semibold text-white/35">
              Investments
            </p>

            <p className="text-[6px] text-white/15">
              Synced
            </p>
          </div>

          <Check
            size={9}
            className="text-emerald-300/50"
          />
        </div>

        <div className="absolute bottom-[18%] left-[28%] flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 backdrop-blur-xl">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-400/[0.07] text-violet-300/50">
            <Sparkles size={11} />
          </div>

          <div>
            <p className="text-[7px] font-semibold text-white/35">
              Goals
            </p>

            <p className="text-[6px] text-white/15">
              Organized
            </p>
          </div>
        </div>

        {/* Connecting points */}
        <div className="absolute left-[31%] top-[41%] h-1.5 w-1.5 rounded-full bg-emerald-300/60 shadow-[0_0_12px_rgba(52,211,153,0.6)]" />

        <div className="absolute right-[31%] top-[47%] h-1.5 w-1.5 rounded-full bg-blue-300/50 shadow-[0_0_12px_rgba(96,165,250,0.5)]" />

        <div className="absolute bottom-[34%] left-[43%] h-1.5 w-1.5 rounded-full bg-violet-300/50 shadow-[0_0_12px_rgba(167,139,250,0.5)]" />
      </div>

      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/[0.05] pt-4">
        <div className="flex items-center gap-2">
          <ShieldCheck
            size={11}
            className="text-emerald-300/45"
          />

          <span className="text-[7px] text-white/20">
            Secure connections
          </span>
        </div>

        <span className="text-[7px] text-white/10">
          3 accounts connected
        </span>
      </div>
    </div>
  );
}

function UnderstandVisual() {
  return (
    <div className="relative h-full min-h-[350px] overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b1118]">
      <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-[280px] w-[280px] rounded-full bg-blue-400/[0.035] blur-[110px]" />

      <div className="relative h-full min-h-[350px] p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[7px] uppercase tracking-[0.15em] text-white/15">
              Portfolio overview
            </p>

            <p className="mt-1 text-[9px] text-white/30">
              Your financial position
            </p>
          </div>

          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-white/20">
            <ScanSearch size={12} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-3">
            <p className="text-[6px] text-white/15">
              Total balance
            </p>

            <p className="mt-1.5 text-lg font-semibold tracking-[-0.06em] text-white/70">
              $284.9K
            </p>

            <p className="mt-1 text-[6px] text-emerald-300/45">
              +18.42% YTD
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-3">
            <p className="text-[6px] text-white/15">
              Risk profile
            </p>

            <p className="mt-1.5 text-lg font-semibold tracking-[-0.06em] text-white/70">
              Moderate
            </p>

            <p className="mt-1 text-[6px] text-blue-300/40">
              42 / 100
            </p>
          </div>
        </div>

        {/* Allocation */}
        <div className="mt-2 rounded-xl border border-white/[0.05] bg-white/[0.012] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[7px] text-white/15">
              Asset allocation
            </p>

            <p className="text-[6px] text-white/10">
              Current
            </p>
          </div>

          <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/[0.04]">
            <div className="w-[42%] bg-emerald-300/55" />
            <div className="w-[28%] bg-blue-300/40" />
            <div className="w-[18%] bg-violet-300/35" />
            <div className="w-[12%] bg-white/15" />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-y-2">
            {[
              ["Stocks", "42%", "bg-emerald-300/60"],
              ["ETFs", "28%", "bg-blue-300/45"],
              ["Bonds", "18%", "bg-violet-300/40"],
              ["Cash", "12%", "bg-white/25"],
            ].map(([label, value, dot]) => (
              <div
                key={label}
                className="flex items-center gap-1.5"
              >
                <span
                  className={`h-1 w-1 rounded-full ${dot}`}
                />

                <span className="text-[6px] text-white/20">
                  {label}
                </span>

                <span className="text-[6px] text-white/35">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Signal */}
        <div className="mt-2 flex items-center justify-between rounded-xl border border-amber-400/[0.07] bg-amber-400/[0.018] p-3">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-300/[0.06] text-amber-300/45">
              <Sparkles size={10} />
            </div>

            <div>
              <p className="text-[7px] font-semibold text-white/30">
                Concentration detected
              </p>

              <p className="mt-0.5 text-[6px] text-white/15">
                Technology +4.7% above target
              </p>
            </div>
          </div>

          <ChevronRight
            size={11}
            className="text-white/15"
          />
        </div>
      </div>
    </div>
  );
}

function ConfidenceVisual() {
  return (
    <div className="relative h-full min-h-[350px] overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b1118]">
      <div className="pointer-events-none absolute bottom-[-100px] left-[-80px] h-[280px] w-[280px] rounded-full bg-emerald-400/[0.035] blur-[110px]" />

      <div className="relative h-full min-h-[350px] p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[7px] uppercase tracking-[0.15em] text-white/15">
              Decision center
            </p>

            <p className="mt-1 text-[9px] text-white/30">
              One clear view before you act
            </p>
          </div>

          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/10 bg-emerald-400/[0.04] text-emerald-300/50">
            <Sparkles size={12} />
          </div>
        </div>

        <div className="mt-7 flex items-center gap-4">
          <div className="relative flex h-[112px] w-[112px] shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 112 112"
              className="absolute inset-0 h-full w-full -rotate-90"
            >
              <circle
                cx="56"
                cy="56"
                r="44"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="6"
              />

              <circle
                cx="56"
                cy="56"
                r="44"
                fill="none"
                stroke="#34d399"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="276.4"
                strokeDashoffset="33.2"
              />
            </svg>

            <div className="text-center">
              <p className="text-2xl font-semibold tracking-[-0.07em] text-white/80">
                88
              </p>

              <p className="text-[6px] text-white/15">
                confidence
              </p>
            </div>
          </div>

          <div>
            <p className="text-[8px] font-semibold text-emerald-300/50">
              Strong position
            </p>

            <p className="mt-1.5 max-w-[190px] text-[7px] leading-4 text-white/20">
              Your portfolio, goals and current risk profile are
              aligned with your long-term strategy.
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-2">
          {[
            ["Portfolio diversified", true],
            ["Goals on track", true],
            ["Risk within range", true],
            ["Liquidity healthy", true],
          ].map(([label, checked]) => (
            <div
              key={label as string}
              className="flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.012] px-3 py-2.5"
            >
              <span className="text-[7px] text-white/25">
                {label as string}
              </span>

              {checked && (
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400/[0.08] text-emerald-300/55">
                  <Check size={9} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-400/[0.08] bg-emerald-400/[0.018] px-3 py-3">
          <div className="flex items-center gap-2">
            <LockKeyhole
              size={10}
              className="text-emerald-300/45"
            />

            <span className="text-[7px] text-white/20">
              Decision-ready
            </span>
          </div>

          <ArrowUpRight
            size={11}
            className="text-emerald-300/40"
          />
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] =
    useState(0);

  const active = steps[activeStep];

  return (
    <section
      id="how-it-works"
      className="relative py-24 sm:py-32"
    >
      <div className="section-container">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/50">
              <span className="h-px w-6 bg-emerald-400/45" />
              How NOVA works
            </div>

            <h2 className="mt-5 max-w-3xl text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-white/95">
              From scattered data
              <br />
              <span className="green-text">
                to confident decisions.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-white/35 sm:text-[15px] sm:leading-8">
              NOVA brings your financial world into one clear
              workflow — so you spend less time interpreting
              numbers and more time making decisions.
            </p>
          </div>
        </div>

        {/* Workflow */}
        <div className="mt-14 overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#090e14]/90">
          {/* Step navigation */}
          <div className="grid border-b border-white/[0.06] md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive =
                activeStep === index;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() =>
                    setActiveStep(index)
                  }
                  className={`group relative border-b border-white/[0.05] p-5 text-left transition-all duration-300 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 sm:p-6 ${
                    isActive
                      ? "bg-white/[0.025]"
                      : "hover:bg-white/[0.015]"
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-px bg-emerald-400/55 md:top-0 md:bottom-auto" />
                  )}

                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                        isActive
                          ? "border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/65"
                          : "border-white/[0.06] bg-white/[0.015] text-white/20"
                      }`}
                    >
                      <Icon
                        size={14}
                        strokeWidth={1.5}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[7px] font-semibold ${
                            isActive
                              ? "text-emerald-300/45"
                              : "text-white/15"
                          }`}
                        >
                          {step.number}
                        </span>

                        <span className="h-px w-4 bg-white/[0.06]" />
                      </div>

                      <p
                        className={`mt-2 text-[11px] font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                          isActive
                            ? "text-white/70"
                            : "text-white/30"
                        }`}
                      >
                        {step.title}
                      </p>
                    </div>

                    <ChevronRight
                      size={12}
                      className={`ml-auto mt-1 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0.5 text-emerald-300/45"
                          : "text-white/10 group-hover:text-white/20"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active step content */}
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="flex items-center gap-3">
                <StepIcon
                  icon={active.icon}
                  accent={active.accent}
                />

                <div>
                  <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-white/15">
                    Step {active.number}
                  </span>

                  <p className="mt-0.5 text-[10px] font-semibold text-white/45">
                    {active.title}
                  </p>
                </div>
              </div>

              <h3 className="mt-8 max-w-md text-3xl font-semibold leading-[1.02] tracking-[-0.06em] text-white/80 sm:text-4xl">
                {active.title ===
                "Connect your accounts"
                  ? "Bring your financial world together."
                  : active.title ===
                      "Understand your position"
                    ? "See the picture behind the numbers."
                    : "Make decisions with more clarity."}
              </h3>

              <p className="mt-5 max-w-md text-[10px] leading-6 text-white/25 sm:text-[11px]">
                {active.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {activeStep === 0 && (
                  <>
                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      Secure sync
                    </span>

                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      One financial view
                    </span>
                  </>
                )}

                {activeStep === 1 && (
                  <>
                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      Performance
                    </span>

                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      Risk
                    </span>

                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      Allocation
                    </span>
                  </>
                )}

                {activeStep === 2 && (
                  <>
                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      Signals
                    </span>

                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      Goal projections
                    </span>

                    <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[7px] text-white/25">
                      Recommendations
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                className="group mt-8 flex items-center gap-2 text-[8px] font-semibold text-white/30 transition-colors hover:text-emerald-300"
              >
                Explore the platform
                <ArrowRight
                  size={11}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </button>
            </div>

            {/* Visual */}
            <div className="border-t border-white/[0.06] p-3 lg:border-l lg:border-t-0 lg:p-4">
              {activeStep === 0 && (
                <ConnectionVisual />
              )}

              {activeStep === 1 && (
                <UnderstandVisual />
              )}

              {activeStep === 2 && (
                <ConfidenceVisual />
              )}
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-[20px] border border-white/[0.06] bg-white/[0.012] px-5 py-4">
            <div className="flex items-center gap-2">
              <LockKeyhole
                size={12}
                className="text-emerald-300/45"
              />

              <span className="text-[8px] font-semibold text-white/35">
                Secure by design
              </span>
            </div>

            <p className="mt-2 text-[7px] leading-4 text-white/15">
              Your financial connections stay protected through
              secure infrastructure.
            </p>
          </div>

          <div className="rounded-[20px] border border-white/[0.06] bg-white/[0.012] px-5 py-4">
            <div className="flex items-center gap-2">
              <BarChart3
                size={12}
                className="text-blue-300/45"
              />

              <span className="text-[8px] font-semibold text-white/35">
                One source of truth
              </span>
            </div>

            <p className="mt-2 text-[7px] leading-4 text-white/15">
              Performance, risk, markets and goals live in one
              connected experience.
            </p>
          </div>

          <div className="rounded-[20px] border border-white/[0.06] bg-white/[0.012] px-5 py-4">
            <div className="flex items-center gap-2">
              <Sparkles
                size={12}
                className="text-violet-300/45"
              />

              <span className="text-[8px] font-semibold text-white/35">
                Less noise
              </span>
            </div>

            <p className="mt-2 text-[7px] leading-4 text-white/15">
              Clear signals surface what matters without drowning
              you in financial data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}