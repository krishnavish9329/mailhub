import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import hero from "@/assets/images/hero-inbox.png";

interface AuthShellProps {
  backHref: string;
  backLabel: string;
  topRight?: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerNote?: string;
}

/**
 * Reusable single-viewport auth layout with top bar, glassmorphic card, and 3D artwork.
 */
export default function AuthShell({
  backHref,
  backLabel,
  topRight,
  title,
  subtitle,
  children,
  footerNote,
}: AuthShellProps) {
  return (
    <div className="relative min-h-dvh lg:h-dvh w-full bg-[#0A0B10] text-white overflow-x-hidden lg:overflow-hidden flex flex-col">
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 h-[360px] w-[360px] rounded-full bg-[#2563EB]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 h-[420px] w-[420px] rounded-full bg-[#2563EB]/25 blur-[140px]"
      />

      {/* Top Bar */}
      <header className="relative z-10 w-full border-b border-white/10">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8 py-3.5">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel}</span>
          </Link>

          {topRight}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto w-full max-w-[1280px] flex-1 flex items-center px-4 sm:px-8 py-6 lg:py-4">
        <div className="grid w-full grid-cols-1 lg:grid-cols-2 items-center justify-items-center gap-10 lg:gap-16">
          {/* Left Column: Glassmorphic Auth Card */}
          <div className="w-full max-w-[400px]">
            <div className="relative w-full rounded-3xl border border-[#2563EB]/45 bg-gradient-to-b from-[#131826]/95 via-[#0E111A]/95 to-[#0B0D14]/95 px-6 py-5 shadow-[0_0_50px_rgba(37,99,235,0.2)] backdrop-blur-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
              />

              {/* Card Header */}
              <div className="mb-4 flex flex-col items-center text-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#2563EB]/60 bg-[#12151E]">
                  <Mail className="h-4 w-4 text-[#CCFF00]" />
                </div>
                <span className="mt-1 text-[8px] font-semibold tracking-[0.28em] text-slate-300">
                  MAIL
                </span>
                <h1
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  className="mt-1.5 italic font-normal text-3xl leading-tight text-[#CCFF00]"
                >
                  {title}
                </h1>
                <p className="mt-0.5 text-xs text-slate-300">{subtitle}</p>
              </div>

              {children}

              {footerNote && (
                <div className="mt-3 text-center">
                  <div className="my-2.5 h-px w-full bg-white/10" />
                  <p className="text-[10px] tracking-wide text-slate-500">
                    {footerNote}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: 3D Artwork */}
          <div className="hidden lg:flex w-full items-center justify-center">
            <Image
              src={hero}
              alt="3D Glassmorphic Unified Gmail Workspace"
              width={520}
              height={520}
              priority
              className="max-h-[70dvh] w-auto object-contain drop-shadow-[0_25px_55px_rgba(37,99,235,0.35)] select-none"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
