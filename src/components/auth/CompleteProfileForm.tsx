"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Loader2, Lock } from "lucide-react";
import { completeRegistrationProfile } from "@/api/authActions";

const DEFAULT_TOKEN =
  "84ca1b1575c29b4958d694a499aa8edeb28de30416b4947d6653ad3ae50c4441";

export default function CompleteProfileForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "Krishna.toss.it@gmail.com";
  const token = searchParams.get("token") || DEFAULT_TOKEN;

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const shortToken =
    token.length > 12 ? `${token.slice(0, 8)}...${token.slice(-4)}` : token;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await completeRegistrationProfile({
        token,
        firstName,
        middleName,
        lastName,
        email,
      });
      const params = new URLSearchParams({ email, token });
      router.push(`/email/verify-otp?${params.toString()}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {error && (
        <div className="mb-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {error}
        </div>
      )}
      {/* Verified Token Banner */}
      <div className="mb-3 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-[11px] text-emerald-300">
        <Check className="h-3.5 w-3.5 text-emerald-400" />
        <span>Verified · Token active: {shortToken}</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="first-name"
              className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
            >
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              required
              placeholder="John"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="middle-name"
              className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
            >
              Middle Name (Optional)
            </label>
            <input
              id="middle-name"
              type="text"
              placeholder="M"
              value={middleName}
              onChange={(e) => setMiddleName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="last-name"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Last Name
          </label>
          <input
            id="last-name"
            type="text"
            required
            placeholder="Doe"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="verified-email"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Email Address
          </label>
          <div className="relative">
            <input
              id="verified-email"
              type="email"
              readOnly
              value={email}
              className="w-full rounded-xl border border-white/10 bg-[#141821]/80 px-3 py-2 pr-9 text-xs sm:text-sm text-slate-200 focus:outline-none"
            />
            <Lock className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        <div>
          <label
            htmlFor="verification-token"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Verification Token
          </label>
          <div className="relative">
            <input
              id="verification-token"
              type="text"
              readOnly
              value={token}
              className="w-full truncate rounded-xl border border-white/10 bg-[#141821]/80 px-3 py-2 pr-9 text-[11px] text-slate-400 focus:outline-none"
            />
            <Lock className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#CCFF00] py-2.5 text-xs font-bold tracking-[0.14em] text-[#0A0B10] shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:bg-[#d8ff33] disabled:opacity-60 transition-all"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>COMPLETE REGISTER</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
