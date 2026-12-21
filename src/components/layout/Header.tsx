import Link from "next/link";
import { ArrowRight, Mail, Play, Search } from "lucide-react";

const NAV_LINKS = [
  { label: "FEATURES", href: "#features" },
  { label: "SECURITY", href: "#security" },
  { label: "PRICING", href: "#pricing" },
  { label: "SUPPORT", href: "#support" },
];
export default function Header() {
  return (
     <header className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-12 pt-6">
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          {/* Left: Brand Logo + Nav Links */}
          <div className="flex items-center gap-10 lg:gap-14">
            <Link
              href="/"
              className="flex flex-col items-center group focus:outline-none"
            >
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#2563EB]/60 bg-[#12151E] shadow-[0_0_15px_rgba(37,99,235,0.4)] group-hover:border-[#CCFF00] transition-colors">
                <Mail className="h-4 w-4 text-[#CCFF00]" />
              </div>
              <span className="mt-1 text-[9px] font-semibold tracking-[0.28em] text-slate-300">
                MAIL
              </span>
            </Link>

            <div className="hidden md:block h-7 w-px bg-white/10" />

            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-8 lg:gap-11"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs font-medium tracking-[0.18em] text-slate-300 hover:text-[#CCFF00] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Search Icon + Acid Lime LOGIN CTA */}
          <div className="flex items-center gap-5 sm:gap-6">
            <button
              type="button"
              aria-label="Search features"
              className="p-2 text-slate-300 hover:text-[#CCFF00] transition-colors"
            >
              <Search className="h-5 w-5 stroke-[1.75]" />
            </button>

            <Link
              href="/email/login"
              className="inline-flex items-center gap-2 rounded-full bg-[#CCFF00] px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-[#0A0B10] shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:bg-[#d8ff33] hover:scale-[1.02] active:scale-[0.99] transition-all"
            >
              <span>LOGIN</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </header>
  );
}