import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Play, Search } from "lucide-react";
import heroImage from "@/assets/images/hero-inbox.png"
import Header from "@/components/layout/Header"

interface FeatureHighlight {
  title: string;
  subtitle: string;
}

const NAV_LINKS = [
  { label: "FEATURES", href: "#features" },
  { label: "SECURITY", href: "#security" },
  { label: "PRICING", href: "#pricing" },
  { label: "SUPPORT", href: "#support" },
];

const HERO_SPECS: FeatureHighlight[] = [
  { title: "MULTI", subtitle: "GMAIL ACCOUNTS" },
  { title: "AES-256", subtitle: "ENCRYPTED SYNC" },
  { title: "IMAP/SMTP", subtitle: "INSTANT ENGINE" },
];

export default function HomePage() {
  return (
    <div className="relative min-h-dvh lg:h-dvh bg-[#0A0B10] text-white overflow-x-hidden lg:overflow-hidden flex flex-col justify-between">
      {/* Ambient Radial Glows (Midnight Black + Electric Cobalt Blue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-[#2563EB]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 h-[620px] w-[620px] rounded-full bg-[#2563EB]/25 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-16 h-[400px] w-[400px] rounded-full bg-[#1D4ED8]/20 blur-[130px]"
      />

      {/* Top Navigation Bar */}
      <Header />

      {/* Main Hero Section */}
      <main className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 px-6 sm:px-12 py-8 lg:py-4 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left Column: Editorial Typography + CTAs + Specs */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h1 className="leading-[0.95] tracking-tight">
              <span
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="block italic font-normal text-5xl sm:text-6xl lg:text-7xl xl:text-[84px] text-[#CCFF00] drop-shadow-[0_0_25px_rgba(204,255,0,0.18)]"
              >
                Master
              </span>
              <span
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="block font-normal text-5xl sm:text-6xl lg:text-7xl xl:text-[78px] text-[#D4FF33] mt-1"
              >
                Every
              </span>
              <span className="block font-light text-5xl sm:text-6xl lg:text-7xl xl:text-[78px] text-[#1D63FF] mt-1">
                Inbox
              </span>
            </h1>

            <p className="mt-4 lg:mt-5 max-w-md text-sm sm:text-base lg:text-[17px] leading-relaxed text-slate-400 font-normal">
              Unified Gmail workspace, effortless control, built for your daily
              workflow.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-6 lg:mt-7 flex flex-wrap items-center gap-5 sm:gap-6">
              <Link
                href="/register"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#CCFF00] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#0A0B10] shadow-[0_0_30px_rgba(204,255,0,0.4)] hover:bg-[#d8ff33] hover:scale-[1.02] transition-all"
              >
                <span>GET STARTED</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </Link>

              <Link
                href="#demo"
                className="group inline-flex items-center gap-3.5 text-left focus:outline-none"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.03] group-hover:border-[#CCFF00] group-hover:bg-[#CCFF00]/10 transition-all">
                  <Play className="h-3.5 w-3.5 fill-white text-white group-hover:fill-[#CCFF00] group-hover:text-[#CCFF00] ml-0.5 transition-colors" />
                </span>
                <span className="text-[11px] font-semibold tracking-[0.16em] leading-tight text-slate-200 group-hover:text-[#CCFF00] transition-colors">
                  WATCH
                  <br />
                  DEMO
                </span>
              </Link>
            </div>

            {/* Bottom Left Technical Specs Strip */}
            <div className="mt-8 lg:mt-10 flex flex-wrap items-center gap-5 sm:gap-8">
              {HERO_SPECS.map((spec, index) => (
                <div key={spec.title} className="flex items-center gap-6 sm:gap-8">
                  <div>
                    <div className="text-base sm:text-lg font-semibold tracking-wide text-white">
                      {spec.title}
                    </div>
                    <div className="mt-0.5 text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase">
                      {spec.subtitle}
                    </div>
                  </div>
                  {index < HERO_SPECS.length - 1 && (
                    <div className="h-9 w-px bg-white/15" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Glassmorphic Inbox Hero Visual */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[580px] flex items-center justify-center">
              {/* Subtle Cobalt Backlight */}
              <div
                aria-hidden="true"
                className="absolute inset-10 rounded-full bg-gradient-to-tr from-[#2563EB]/30 via-[#3B82F6]/15 to-[#CCFF00]/15 blur-3xl"
              />

              {/* Replace /images/hero-inbox.png with your cropped 3D artwork */}
              <Image
                src={heroImage}
                alt="3D Glassmorphic Unified Gmail Workspace Illustration"
                width={680}
                height={680}
                priority
                className="relative z-10 max-h-[45dvh] sm:max-h-[52dvh] lg:max-h-[68dvh] w-auto object-contain drop-shadow-[0_25px_50px_rgba(37,99,235,0.35)] select-none"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}