"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { registerStart, verifyRegistrationLink } from "@/api/authActions";

export default function CreateAccountForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await registerStart({ username, email, mobile });
      const token = res?.data?.token || res?.token || "";
      if (token) {
        await verifyRegistrationLink(token);
      }
      const params = new URLSearchParams({
        email: email.trim(),
        ...(token ? { token } : {}),
      });
      router.push(`/email/complete-profile?${params.toString()}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label
            htmlFor="username"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            required
            placeholder="Krishna"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="create-email"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Email Address
          </label>
          <input
            id="create-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Mobile Number
          </label>
          <input
            id="mobile"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 9876543210"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
          />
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
              <span>CONTINUE</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </>
          )}
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-slate-400">
        Already have an account?{" "}
        <Link href="/email/login" className="font-medium text-[#CCFF00] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
