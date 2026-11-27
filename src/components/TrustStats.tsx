import {
    Activity,
    ArrowUpRight,
    Globe2,
    ShieldCheck,
  } from "lucide-react";
  
  const stats = [
    {
      value: "$2.4B+",
      label: "Assets tracked",
      detail: "Across global portfolios",
      icon: Globe2,
    },
    {
      value: "18K+",
      label: "Active investors",
      detail: "Growing every month",
      icon: Activity,
    },
    {
      value: "99.99%",
      label: "Platform uptime",
      detail: "Built for reliability",
      icon: ShieldCheck,
    },
    {
      value: "24/7",
      label: "Market monitoring",
      detail: "Always-on intelligence",
      icon: ArrowUpRight,
    },
  ];
  
  export default function TrustStats() {
    return (
      <section className="relative border-y border-white/[0.055] bg-white/[0.012]">
        <div className="section-container">
          <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.055] rtl:divide-x-reverse md:grid-cols-4 md:divide-y-0">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
  
              return (
                <div
                  key={stat.label}
                  className={`group relative px-4 py-7 transition-colors duration-500 hover:bg-white/[0.018] sm:px-7 sm:py-8 lg:px-9 ${
                    index === 1
                      ? "border-l-0 md:border-l md:border-white/[0.055]"
                      : ""
                  }`}
                >
                  {/* Hover accent */}
                  <div className="absolute inset-x-7 top-0 h-px scale-x-0 bg-emerald-400/50 transition-transform duration-500 group-hover:scale-x-100" />
  
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[clamp(1.45rem,3vw,2rem)] font-semibold tracking-[-0.06em] text-white/90">
                        {stat.value}
                      </p>
  
                      <p className="mt-1 text-[10px] font-medium text-white/45 sm:text-[11px]">
                        {stat.label}
                      </p>
  
                      <p className="mt-1.5 text-[8px] leading-5 text-white/20 sm:text-[9px]">
                        {stat.detail}
                      </p>
                    </div>
  
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-white/25 transition-all duration-500 group-hover:border-emerald-400/15 group-hover:bg-emerald-400/[0.05] group-hover:text-emerald-300/70">
                      <Icon size={14} strokeWidth={1.6} />
                    </div>
                  </div>
  
                  {/* Bottom signal */}
                  <div className="mt-5 flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-emerald-400/70 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
  
                    <span className="text-[7px] font-medium uppercase tracking-[0.14em] text-emerald-300/35">
                      Live
                    </span>
  
                    <div className="ml-auto flex items-end gap-[2px] opacity-30 transition-opacity duration-300 group-hover:opacity-70">
                      <span className="h-1.5 w-[2px] rounded-full bg-emerald-400" />
                      <span className="h-2.5 w-[2px] rounded-full bg-emerald-400" />
                      <span className="h-4 w-[2px] rounded-full bg-emerald-400" />
                      <span className="h-2 w-[2px] rounded-full bg-emerald-400" />
                      <span className="h-3 w-[2px] rounded-full bg-emerald-400" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }