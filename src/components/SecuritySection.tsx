"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Check,
  ChevronRight,
  CloudCog,
  EyeOff,
  Fingerprint,
  Globe2,
  KeyRound,
  LockKeyhole,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Wifi,
} from "lucide-react";

const securityLayers = [
  {
    id: "encryption",
    number: "01",
    title: "Encrypted by default",
    short: "Data protection",
    description:
      "Sensitive financial information is protected with modern encryption across data transmission and storage.",
    icon: LockKeyhole,
    accent: "emerald",
    stats: [
      ["Transport", "TLS 1.3"],
      ["Storage", "AES-256"],
      ["Sessions", "Protected"],
    ],
  },
  {
    id: "infrastructure",
    number: "02",
    title: "Secure infrastructure",
    short: "Resilient systems",
    description:
      "NOVA is designed around isolated services, controlled access and resilient infrastructure built for financial workloads.",
    icon: CloudCog,
    accent: "blue",
    stats: [
      ["Availability", "99.99%"],
      ["Monitoring", "24 / 7"],
      ["Recovery", "Automated"],
    ],
  },
  {
    id: "privacy",
    number: "03",
    title: "Privacy-first",
    short: "Your data, your control",
    description:
      "Your financial information is treated as yours. NOVA minimizes unnecessary exposure and keeps access tightly controlled.",
    icon: EyeOff,
    accent: "violet",
    stats: [
      ["Data access", "Controlled"],
      ["Sharing", "Limited"],
      ["Identity", "Protected"],
    ],
  },
];

function SecurityIcon({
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

function NetworkVisual() {
  return (
    <div className="relative min-h-[430px] overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#090f14]">
      <div className="pointer-events-none absolute left-[-120px] top-[-120px] h-[360px] w-[360px] rounded-full bg-emerald-400/[0.035] blur-[120px]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div className="relative flex min-h-[430px] items-center justify-center p-8">
        {/* Outer rings */}
        <div className="absolute h-[320px] w-[320px] rounded-full border border-white/[0.035]" />

        <div className="absolute h-[245px] w-[245px] rounded-full border border-dashed border-white/[0.05]" />

        <div className="absolute h-[175px] w-[175px] rounded-full border border-emerald-400/[0.07]" />

        {/* Center */}
        <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-[30px] border border-emerald-400/10 bg-[#0d1715] shadow-[0_0_80px_rgba(52,211,153,0.07)]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/65">
            <ShieldCheck
              size={18}
              strokeWidth={1.5}
            />
          </div>

          <p className="mt-2 text-[8px] font-semibold tracking-[0.12em] text-white/35">
            NOVA
          </p>

          <p className="mt-0.5 text-[6px] text-emerald-300/35">
            Protected
          </p>
        </div>

        {/* Nodes */}
        <div className="absolute left-[12%] top-[23%] flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0c131a]/90 px-3 py-2 backdrop-blur-xl">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-400/[0.06] text-blue-300/50">
            <Server size={12} />
          </div>

          <div>
            <p className="text-[7px] font-semibold text-white/35">
              Core systems
            </p>

            <p className="mt-0.5 text-[6px] text-white/15">
              Operational
            </p>
          </div>

          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_9px_rgba(52,211,153,0.6)]" />
        </div>

        <div className="absolute right-[10%] top-[28%] flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0c131a]/90 px-3 py-2 backdrop-blur-xl">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-400/[0.06] text-violet-300/50">
            <KeyRound size={12} />
          </div>

          <div>
            <p className="text-[7px] font-semibold text-white/35">
              Access control
            </p>

            <p className="mt-0.5 text-[6px] text-white/15">
              Restricted
            </p>
          </div>

          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_9px_rgba(52,211,153,0.6)]" />
        </div>

        <div className="absolute bottom-[18%] left-[20%] flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0c131a]/90 px-3 py-2 backdrop-blur-xl">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/[0.06] text-emerald-300/50">
            <Network size={12} />
          </div>

          <div>
            <p className="text-[7px] font-semibold text-white/35">
              Data layer
            </p>

            <p className="mt-0.5 text-[6px] text-white/15">
              Encrypted
            </p>
          </div>

          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_9px_rgba(52,211,153,0.6)]" />
        </div>

        <div className="absolute bottom-[19%] right-[14%] flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#0c131a]/90 px-3 py-2 backdrop-blur-xl">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-400/[0.06] text-blue-300/50">
            <Activity size={12} />
          </div>

          <div>
            <p className="text-[7px] font-semibold text-white/35">
              Monitoring
            </p>

            <p className="mt-0.5 text-[6px] text-white/15">
              24 / 7
            </p>
          </div>

          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_9px_rgba(52,211,153,0.6)]" />
        </div>

        {/* Signal dots */}
        <span className="absolute left-[33%] top-[39%] h-1.5 w-1.5 rounded-full bg-emerald-300/60 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />

        <span className="absolute right-[31%] top-[43%] h-1.5 w-1.5 rounded-full bg-blue-300/55 shadow-[0_0_12px_rgba(96,165,250,0.6)]" />

        <span className="absolute bottom-[35%] left-[42%] h-1.5 w-1.5 rounded-full bg-violet-300/55 shadow-[0_0_12px_rgba(167,139,250,0.6)]" />
      </div>

      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.05] pt-4">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />

          <span className="text-[7px] text-white/20">
            All systems operational
          </span>
        </div>

        <span className="text-[7px] text-white/10">
          Security layer active
        </span>
      </div>
    </div>
  );
}

function SecurityMetrics() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.015] p-4">
        <div className="flex items-center justify-between">
          <span className="text-[7px] text-white/15">
            Infrastructure uptime
          </span>

          <Activity
            size={11}
            className="text-emerald-300/45"
          />
        </div>

        <p className="mt-2 text-2xl font-semibold tracking-[-0.06em] text-white/70">
          99.99%
        </p>

        <div className="mt-3 flex items-center gap-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(
            (item) => (
              <span
                key={item}
                className="h-5 flex-1 rounded-sm bg-emerald-400/25"
              />
            ),
          )}
        </div>

        <p className="mt-2 text-[6px] text-white/10">
          System reliability over the last 12 months
        </p>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.015] p-4">
        <div className="flex items-center justify-between">
          <span className="text-[7px] text-white/15">
            Threat monitoring
          </span>

          <Fingerprint
            size={11}
            className="text-blue-300/45"
          />
        </div>

        <p className="mt-2 text-2xl font-semibold tracking-[-0.06em] text-white/70">
          24/7
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />

          <span className="text-[7px] text-emerald-300/40">
            Active monitoring
          </span>
        </div>

        <p className="mt-2 text-[6px] text-white/10">
          Continuous infrastructure and access monitoring
        </p>
      </div>
    </div>
  );
}

export default function SecuritySection() {
  const [activeLayer, setActiveLayer] =
    useState(0);

  const active = securityLayers[activeLayer];

  return (
    <section
      id="security"
      className="relative py-24 sm:py-32"
    >
      <div className="section-container">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/50">
              <span className="h-px w-6 bg-emerald-400/45" />
              Security & privacy
            </div>

            <h2 className="mt-5 max-w-3xl text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.07em] text-white/95">
              Your financial world
              <br />
              <span className="green-text">
                deserves serious protection.
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-white/35 sm:text-[15px] sm:leading-8">
              NOVA is designed around privacy, controlled access
              and resilient infrastructure — because trust is part
              of the product.
            </p>
          </div>
        </div>

        {/* Security workspace */}
        <div className="mt-14 grid gap-3 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Layer navigation */}
          <div className="space-y-2">
            {securityLayers.map((layer, index) => {
              const Icon = layer.icon;
              const isActive =
                activeLayer === index;

              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() =>
                    setActiveLayer(index)
                  }
                  className={`group relative w-full overflow-hidden rounded-[22px] border p-5 text-left transition-all duration-300 sm:p-6 ${
                    isActive
                      ? "border-white/[0.11] bg-white/[0.03]"
                      : "border-white/[0.06] bg-white/[0.012] hover:border-white/[0.1] hover:bg-white/[0.02]"
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-y-0 left-0 w-px bg-emerald-400/60" />
                  )}

                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                        isActive
                          ? "border-emerald-400/10 bg-emerald-400/[0.06] text-emerald-300/65"
                          : "border-white/[0.06] bg-white/[0.015] text-white/20"
                      }`}
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.5}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[7px] font-semibold ${
                            isActive
                              ? "text-emerald-300/45"
                              : "text-white/15"
                          }`}
                        >
                          {layer.number}
                        </span>

                        <span className="h-px w-4 bg-white/[0.06]" />
                      </div>

                      <p
                        className={`mt-2 text-[11px] font-semibold tracking-[-0.02em] ${
                          isActive
                            ? "text-white/70"
                            : "text-white/30"
                        }`}
                      >
                        {layer.title}
                      </p>

                      <p className="mt-1 text-[7px] text-white/15">
                        {layer.short}
                      </p>
                    </div>

                    <ChevronRight
                      size={12}
                      className={`mt-2 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0.5 text-emerald-300/45"
                          : "text-white/10 group-hover:text-white/25"
                      }`}
                    />
                  </div>
                </button>
              );
            })}

            {/* Trust statement */}
            <div className="rounded-[22px] border border-emerald-400/[0.07] bg-emerald-400/[0.015] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/[0.05] text-emerald-300/50">
                  <ShieldCheck
                    size={14}
                    strokeWidth={1.5}
                  />
                </div>

                <div>
                  <p className="text-[9px] font-semibold text-white/40">
                    Built for trust
                  </p>

                  <p className="mt-1.5 text-[7px] leading-5 text-white/15">
                    Security isn&apos;t an add-on in NOVA. It is
                    part of the architecture from the beginning.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Active layer */}
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.07] bg-[#0b1118]/90">
            <div className="pointer-events-none absolute right-[-130px] top-[-130px] h-[360px] w-[360px] rounded-full bg-emerald-400/[0.025] blur-[120px]" />

            <div className="relative p-5 sm:p-7 lg:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <SecurityIcon
                    icon={active.icon}
                    accent={active.accent}
                  />

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[7px] font-semibold uppercase tracking-[0.16em] text-emerald-300/40">
                        Security layer
                      </span>

                      <span className="h-1 w-1 rounded-full bg-white/10" />

                      <span className="text-[7px] text-white/15">
                        {active.number}
                      </span>
                    </div>

                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.06em] text-white/80 sm:text-3xl">
                      {active.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/[0.025] px-2.5 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />

                  <span className="text-[7px] font-semibold text-emerald-300/45">
                    Active
                  </span>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-[9px] leading-6 text-white/25 sm:text-[10px] sm:leading-7">
                {active.description}
              </p>

              {/* Main visual */}
              <div className="mt-7 rounded-[22px] border border-white/[0.05] bg-white/[0.012] p-4 sm:p-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  {active.stats.map(
                    ([label, value]) => (
                      <div
                        key={label}
                        className="rounded-xl border border-white/[0.05] bg-white/[0.012] p-3"
                      >
                        <p className="text-[7px] text-white/15">
                          {label}
                        </p>

                        <p className="mt-1.5 text-[11px] font-semibold text-white/55">
                          {value}
                        </p>

                        <div className="mt-2 flex items-center gap-1">
                          <Check
                            size={8}
                            className="text-emerald-300/45"
                          />

                          <span className="text-[6px] text-white/12">
                            Verified layer
                          </span>
                        </div>
                      </div>
                    ),
                  )}
                </div>

                {/* Security activity */}
                <div className="mt-3 rounded-xl border border-white/[0.05] bg-[#091017] p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Activity
                        size={11}
                        className="text-emerald-300/45"
                      />

                      <span className="text-[7px] font-semibold text-white/25">
                        Security activity
                      </span>
                    </div>

                    <span className="text-[6px] text-white/10">
                      Live
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {[
                      [
                        "Access controls",
                        "All permissions verified",
                        "Just now",
                      ],
                      [
                        "Infrastructure",
                        "Systems operating normally",
                        "2m ago",
                      ],
                      [
                        "Data protection",
                        "Encryption layer active",
                        "5m ago",
                      ],
                    ].map(
                      ([title, description, time]) => (
                        <div
                          key={title}
                          className="flex items-center gap-3"
                        >
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-400/[0.05] text-emerald-300/40">
                            <Check size={9} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-[7px] font-medium text-white/30">
                              {title}
                            </p>

                            <p className="mt-0.5 truncate text-[6px] text-white/12">
                              {description}
                            </p>
                          </div>

                          <span className="shrink-0 text-[6px] text-white/10">
                            {time}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom metrics */}
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.012] p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/[0.05] text-emerald-300/45">
                    <TimerReset size={12} />
                  </div>

                  <div>
                    <p className="text-[7px] text-white/15">
                      Continuous monitoring
                    </p>

                    <p className="mt-0.5 text-[8px] font-semibold text-white/35">
                      24 / 7 protection
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.012] p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/[0.05] text-blue-300/45">
                    <Wifi size={12} />
                  </div>

                  <div>
                    <p className="text-[7px] text-white/15">
                      Connection security
                    </p>

                    <p className="mt-0.5 text-[8px] font-semibold text-white/35">
                      Secure by default
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security metrics */}
        <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1fr_0.8fr]">
          <SecurityMetrics />

          <div className="rounded-[24px] border border-white/[0.06] bg-white/[0.012] p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[8px] font-semibold uppercase tracking-[0.15em] text-white/15">
                  Infrastructure
                </span>

                <h3 className="mt-2 text-lg font-semibold tracking-[-0.04em] text-white/55">
                  Built for resilience.
                </h3>
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-white/20">
                <Globe2 size={13} />
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {[
                ["Distributed architecture", "Active"],
                ["Automated recovery", "Ready"],
                ["Continuous monitoring", "Active"],
                ["Controlled access", "Enforced"],
              ].map(([label, status]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.012] px-3 py-2.5"
                >
                  <span className="text-[7px] text-white/20">
                    {label}
                  </span>

                  <span className="flex items-center gap-1.5 text-[7px] font-semibold text-emerald-300/40">
                    <span className="h-1 w-1 rounded-full bg-emerald-400/55" />
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border border-emerald-400/[0.08] bg-emerald-400/[0.015] p-5 sm:p-6">
            <div className="pointer-events-none absolute bottom-[-80px] right-[-80px] h-48 w-48 rounded-full bg-emerald-400/[0.04] blur-[80px]" />

            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/[0.06] text-emerald-300/55">
                <ShieldCheck
                  size={15}
                  strokeWidth={1.5}
                />
              </div>

              <p className="mt-5 text-[8px] font-semibold uppercase tracking-[0.14em] text-emerald-300/40">
                Trust layer
              </p>

              <h3 className="mt-2 text-xl font-semibold leading-[1.05] tracking-[-0.05em] text-white/65">
                Security is part of the experience.
              </h3>

              <p className="mt-3 text-[7px] leading-5 text-white/15">
                From account connections to portfolio insights,
                protection stays quietly present in the background.
              </p>

              <button
                type="button"
                className="group mt-5 flex items-center gap-2 text-[7px] font-semibold text-white/25 transition-colors hover:text-emerald-300"
              >
                Security overview
                <ArrowUpRight
                  size={10}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-4 flex flex-col gap-2 text-[7px] text-white/10 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Security architecture shown for product demonstration.
          </span>

          <div className="flex items-center gap-2">
            <ShieldCheck size={9} />
            <span>Designed around privacy and resilience</span>
          </div>
        </div>
      </div>
    </section>
  );
}