"use client";

import { useState } from "react";
import {
  Bell,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const navLinks = [
  { label: "Overview", href: "#hero" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Markets", href: "#markets" },
  { label: "Insights", href: "#insights" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-[1240px]">
        <nav className="glass-strong rounded-2xl px-4 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.28)]">
          <div className="flex items-center justify-between gap-6">
            {/* Logo */}
            <a
              href="#hero"
              onClick={closeMenu}
              className="group flex shrink-0 items-center gap-3"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300 transition-all duration-300 group-hover:border-emerald-400/40 group-hover:bg-emerald-400/[0.12]">
                <Sparkles
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-500 group-hover:rotate-12"
                />

                <span className="absolute inset-0 rounded-xl bg-emerald-400/10 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="leading-none">
                <span className="text-[17px] font-semibold tracking-[-0.04em]">
                  NOVA
                </span>

                <span className="ml-2 hidden text-[9px] font-medium uppercase tracking-[0.28em] text-white/30 sm:inline">
                  Wealth
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative text-[13px] font-medium text-white/45 transition-colors duration-300 hover:text-white"
                >
                  {link.label}

                  <span className="absolute -bottom-2 left-1/2 h-px w-0 -translate-x-1/2 bg-emerald-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Notifications"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-white/45 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.05] hover:text-white"
              >
                <Bell
                  size={16}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:-rotate-6"
                />

                <span className="absolute mt-[-18px] ml-[14px] h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              </button>

              <button
                type="button"
                className="group flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.05]"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400/20 to-blue-400/20 text-[9px] font-bold text-white/70">
                  JD
                </div>

                <ChevronDown
                  size={13}
                  className="text-white/30 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </button>

              <a
                href="#portfolio"
                className="group ml-2 flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-[12px] font-bold text-[#06100c] transition-all duration-300 hover:bg-emerald-300 hover:shadow-[0_0_35px_rgba(52,211,153,0.18)]"
              >
                <span>Start investing</span>

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {/* Mobile Button */}
            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035] text-white/70 transition-all duration-300 hover:border-white/[0.16] hover:bg-white/[0.06] hover:text-white sm:hidden"
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`overflow-hidden transition-all duration-300 sm:hidden ${
              isOpen
                ? "max-h-[430px] opacity-100"
                : "pointer-events-none max-h-0 opacity-0"
            }`}
          >
            <div className="mt-4 border-t border-white/[0.07] pt-4">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="rounded-xl px-4 py-3 text-[13px] font-medium text-white/55 transition-all duration-300 hover:bg-white/[0.04] hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3">
                <button
                  type="button"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.025] text-white/45"
                >
                  <Bell size={16} strokeWidth={1.7} />
                </button>

                <a
                  href="#portfolio"
                  onClick={closeMenu}
                  className="group flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-[12px] font-bold text-[#06100c] transition-all duration-300 hover:bg-emerald-300"
                >
                  <span>Start investing</span>

                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}