"use client";

import { ArrowUpRight, Check, ChevronRight, Sparkles } from "lucide-react";

const benefits = [
  "See your complete financial picture",
  "Understand risk before it becomes a problem",
  "Stay aligned with your long-term goals",
];

export default function FinalCTA() {
  return (
    <section
      id="start"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
    >
      <div className="section-container">
        <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#090f14]">
          {/* Ambient lights */}
          <div className="pointer-events-none absolute left-1/2 top-[-280px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-400/[0.055] blur-[140px]" />

          <div className="pointer-events-none absolute bottom-[-260px] left-[-180px] h-[480px] w-[480px] rounded-full bg-blue-400/[0.025] blur-[130px]" />

          <div className="pointer-events-none absolute bottom-[-300px] right-[-160px] h-[500px] w-[500px] rounded-full bg-emerald-400/[0.025] blur-[140px]" />

          {/* Fine grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage:
                "linear-gradient(to bottom, black 0%, transparent 85%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, transparent 85%)",
            }}
          />

          {/* Decorative orbit */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.025] lg:block" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-400/[0.035] lg:block" />

          {/* Main content */}
          <div className="relative z-10 px-6 py-14 sm:px-10 sm:py-20 lg:px-20 lg:py-24">
            <div className="mx-auto max-w-4xl text-center">
              {/* Eyebrow */}
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-emerald-400/10 bg-emerald-400/[0.025] px-3 py-1.5">
                <Sparkles
                  size={10}
                  className="text-emerald-300/55"
                  strokeWidth={1.5}
                />

                <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-emerald-300/45">
                  Your next financial move
                </span>
              </div>

              {/* Heading */}
              <h2 className="mx-auto mt-7 max-w-4xl text-[clamp(2.7rem,7vw,6.8rem)] font-semibold leading-[0.86] tracking-[-0.08em] text-white/95">
                Build wealth.
                <br />
                <span className="green-text">
                  With clarity.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/30 sm:text-[15px] sm:leading-8">
                Stop managing your finances from a dozen different
                screens. Bring everything together and make your
                next decision with a clearer picture.
              </p>

              {/* CTA */}
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#portfolio"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-400 px-6 py-3.5 text-[11px] font-bold text-[#06100c] transition-all duration-300 hover:bg-emerald-300 hover:shadow-[0_0_50px_rgba(52,211,153,0.16)] sm:w-auto"
                >
                  <span>Start investing</span>

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href="#portfolio"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-6 py-3.5 text-[11px] font-semibold text-white/45 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-white/70 sm:w-auto"
                >
                  Explore NOVA
                  <ChevronRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              {/* Trust line */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[7px] text-white/12">
                <span>Built for modern investors</span>

                <span className="h-1 w-1 rounded-full bg-white/10" />

                <span>Secure by design</span>

                <span className="h-1 w-1 rounded-full bg-white/10" />

                <span>No commitment</span>
              </div>
            </div>

            {/* Benefits */}
            <div className="mx-auto mt-14 grid max-w-4xl gap-2 border-t border-white/[0.06] pt-5 sm:grid-cols-3">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className="group flex items-center justify-center gap-2 py-2 sm:justify-start"
                >
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/10 bg-emerald-400/[0.04] text-emerald-300/45 transition-all duration-300 group-hover:border-emerald-400/20 group-hover:bg-emerald-400/[0.07]">
                    <Check size={9} strokeWidth={2} />
                  </div>

                  <span className="text-[8px] text-white/20 transition-colors duration-300 group-hover:text-white/35">
                    {benefit}
                  </span>

                  {index < benefits.length - 1 && (
                    <span className="ml-auto hidden h-px w-8 bg-white/[0.04] sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom product signal */}
          <div className="relative z-10 border-t border-white/[0.06] bg-black/[0.12] px-5 py-4 sm:px-8">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute h-2 w-2 rounded-full bg-emerald-400/30 blur-[3px]" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400/60" />
                </span>

                <span className="text-[7px] font-semibold uppercase tracking-[0.15em] text-white/15">
                  NOVA financial intelligence
                </span>
              </div>

              <div className="flex items-center gap-4 text-[7px] text-white/10">
                <span>Portfolio</span>
                <span>Markets</span>
                <span>Goals</span>
                <span>Insights</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tiny disclaimer */}
        <div className="mt-5 flex flex-col gap-2 px-1 text-[7px] leading-4 text-white/[0.09] sm:flex-row sm:items-center sm:justify-between">
          <span>
            NOVA is a portfolio concept created for demonstration.
          </span>

          <span>
            Investment decisions should always be based on your
            individual circumstances.
          </span>
        </div>
      </div>
    </section>
  );
}