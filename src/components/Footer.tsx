import {
    ArrowUpRight,
    Mail,
    MessageCircle,
    Sparkles,
  } from "lucide-react";
  
  const platformLinks = [
    { label: "Overview", href: "#hero" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Markets", href: "#markets" },
    { label: "Insights", href: "#insights" },
  ];
  
  const companyLinks = [
    { label: "About NOVA", href: "#security" },
    { label: "Security", href: "#security" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Contact", href: "mailto:hello@nova.finance" },
  ];
  
  const legalLinks = [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Disclosures", href: "#" },
  ];
  
  export default function Footer() {
    return (
      <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#05080c]">
        {/* Ambient background */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-400/[0.025] blur-[130px]" />
  
        <div className="section-container relative">
          {/* Main footer */}
          <div className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.4fr_0.7fr_0.7fr] lg:gap-20">
            {/* Brand */}
            <div className="max-w-md">
              <a
                href="#hero"
                className="group inline-flex items-center gap-3"
              >
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.05] text-emerald-300/70 transition-all duration-300 group-hover:border-emerald-400/30 group-hover:bg-emerald-400/[0.09]">
                  <Sparkles
                    size={15}
                    strokeWidth={1.7}
                    className="transition-transform duration-500 group-hover:rotate-12"
                  />
  
                  <span className="absolute inset-0 rounded-xl bg-emerald-400/10 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                </div>
  
                <span className="text-[17px] font-semibold tracking-[-0.05em] text-white/90">
                  NOVA
                </span>
              </a>
  
              <p className="mt-7 max-w-sm text-[13px] leading-7 text-white/20">
                Intelligent wealth management designed to help modern
                investors understand their money, make better decisions,
                and build with confidence.
              </p>
  
              {/* Social */}
              <div className="mt-7 flex items-center gap-2">
                <a
                  href="mailto:hello@nova.finance"
                  aria-label="Email NOVA"
                  className="group flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.02] text-white/25 transition-all duration-300 hover:border-emerald-400/15 hover:bg-emerald-400/[0.04] hover:text-emerald-300/70"
                >
                  <Mail
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </a>
  
                <a
                  href="#"
                  aria-label="NOVA community"
                  className="group flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.02] text-white/25 transition-all duration-300 hover:border-emerald-400/15 hover:bg-emerald-400/[0.04] hover:text-emerald-300/70"
                >
                  <MessageCircle
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </a>
  
                <a
                  href="#"
                  aria-label="NOVA updates"
                  className="group flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.02] text-white/25 transition-all duration-300 hover:border-emerald-400/15 hover:bg-emerald-400/[0.04] hover:text-emerald-300/70"
                >
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
  
            {/* Platform */}
            <FooterColumn
              title="Platform"
              links={platformLinks}
            />
  
            {/* Company */}
            <FooterColumn
              title="Company"
              links={companyLinks}
            />
          </div>
  
          {/* Product signal */}
          <div className="border-y border-white/[0.05] py-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute h-2 w-2 rounded-full bg-emerald-400/20 blur-[3px]" />
                  <span className="relative h-1 w-1 rounded-full bg-emerald-400/50" />
                </span>
  
                <span className="text-[7px] font-semibold uppercase tracking-[0.2em] text-white/15">
                  NOVA Intelligence
                </span>
  
                <span className="h-px w-5 bg-white/[0.06]" />
  
                <span className="text-[7px] text-white/10">
                  Markets monitored continuously
                </span>
              </div>
  
              <a
                href="#hero"
                className="group flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.14em] text-white/20 transition-colors duration-300 hover:text-emerald-300/60"
              >
                Back to top
  
                <ArrowUpRight
                  size={11}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
  
          {/* Bottom */}
          <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[8px] text-white/[0.13]">
              © 2026 NOVA Financial Technologies. All rights reserved.
            </p>
  
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[8px] text-white/[0.13] transition-colors duration-300 hover:text-white/35"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
  
          {/* Disclaimer */}
          <div className="border-t border-white/[0.04] pb-8 pt-5">
            <p className="max-w-4xl text-[7px] leading-4 text-white/[0.08]">
              NOVA is a fictional fintech product concept created for
              portfolio and demonstration purposes. The information,
              market data, performance figures, and financial insights
              displayed throughout this website are illustrative and do
              not constitute financial advice, investment recommendations,
              or an offer to buy or sell securities.
            </p>
          </div>
        </div>
      </footer>
    );
  }
  
  function FooterColumn({
    title,
    links,
  }: {
    title: string;
    links: { label: string; href: string }[];
  }) {
    return (
      <div>
        <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/25">
          {title}
        </p>
  
        <nav className="mt-6 flex flex-col gap-3.5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group flex w-fit items-center gap-1.5 text-[11px] text-white/25 transition-colors duration-300 hover:text-white/70"
            >
              <span>{link.label}</span>
  
              <ArrowUpRight
                size={10}
                className="translate-y-0 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-60"
              />
            </a>
          ))}
        </nav>
      </div>
    );
  }