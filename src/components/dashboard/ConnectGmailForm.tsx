"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";
import { mailboxApi } from "@/api/mailbox.api";

interface ConnectGmailFormProps {
  defaultEmail?: string;
}

export default function ConnectGmailForm({
  defaultEmail = "krishna.toss.it@gmail.com",
}: ConnectGmailFormProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [appPassword, setAppPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [displayName, setDisplayName] = useState("My Gmail");
  const [label, setLabel] = useState<"Personal" | "Work">("Personal");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [mailboxId, setMailboxId] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [verified, setVerified] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSaved(false);
    setVerified(false);
    setVerifyError("");

    try {
      const res = await mailboxApi.connectMailbox({
        providerSlug: "gmail",
        emailAddress: email.trim(),
        appPassword: appPassword.trim(),
        displayName: displayName.trim(),
        label,
      });
      const id = res?.data?.id || res?.id || res?.mailboxId || "";
      setMailboxId(id);
      setSaved(true);
      setAppPassword("");
      setVerifyModalOpen(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to connect mailbox");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!mailboxId) {
      setVerifyError("Mailbox ID not found.");
      return;
    }
    setVerifying(true);
    setVerifyError("");
    try {
      await mailboxApi.verifyMailbox(mailboxId);
      setVerified(true);
    } catch (err: unknown) {
      setVerifyError(
        err instanceof Error ? err.message : "Mailbox verification failed"
      );
    } finally {
      setVerifying(false);
    }
  };

  return (
    <section className="relative rounded-3xl border border-[#2563EB]/50 bg-gradient-to-b from-[#131826]/95 via-[#0E111A]/95 to-[#0B0D14]/95 p-5 sm:p-6 shadow-[0_0_50px_rgba(37,99,235,0.2)] backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
      />

      <div className="mb-4">
        <h2 className="text-base sm:text-lg font-semibold text-white">
          Connect Gmail Mailbox
        </h2>
        <p className="text-xs text-slate-400">
          Enter 16-digit Google App Password
        </p>
      </div>

      {error && (
        <div className="mb-3 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {error}
        </div>
      )}

      {saved && (
        <div className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>Mailbox configuration saved!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Provider (read-only) */}
        <div>
          <label
            htmlFor="provider"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Provider
          </label>
          <div className="relative">
            <input
              id="provider"
              type="text"
              readOnly
              value="gmail — Gmail (IMAP/SMTP)"
              className="w-full rounded-xl border border-white/10 bg-[#141821]/80 px-3.5 py-2.5 pr-9 text-xs sm:text-sm text-slate-200 focus:outline-none"
            />
            <Lock className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="mailbox-email"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Email Address
          </label>
          <input
            id="mailbox-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
          />
        </div>

        {/* Google App Password */}
        <div>
          <label
            htmlFor="app-password"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Google App Password (16-Digit)
          </label>
          <div className="relative">
            <input
              id="app-password"
              type={showPassword ? "text" : "password"}
              required
              placeholder="•••• •••• •••• ••••"
              value={appPassword}
              onChange={(e) => setAppPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3.5 py-2.5 pr-16 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
            />
            <Lock className="pointer-events-none absolute right-9 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide app password" : "Show app password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="mt-1 text-[10px] text-slate-400">Required</p>
        </div>

        {/* Display Name */}
        <div>
          <label
            htmlFor="display-name"
            className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
          >
            Display Name
          </label>
          <input
            id="display-name"
            type="text"
            required
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-1 focus:ring-[#2563EB] transition-colors"
          />
        </div>

        {/* Label */}
        <div>
          <span className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
            Label
          </span>
          <div className="flex items-center gap-2">
            {(["Personal", "Work"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLabel(item)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  label === item
                    ? "border border-[#CCFF00]/70 bg-[#CCFF00]/10 text-[#CCFF00]"
                    : "border border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/30"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="pt-1 text-[10px] text-slate-400">
          Encrypted with AES-256-GCM. Never stored in plain text.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#CCFF00] py-2.5 text-xs font-bold tracking-[0.14em] text-[#0A0B10] shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:bg-[#d8ff33] disabled:opacity-60 transition-all"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>SAVE &amp; CONNECT MAILBOX</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </>
          )}
        </button>
      </form>

      {/* Verify Mailbox Popup Modal */}
      {verifyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-[400px] rounded-3xl border border-[#2563EB]/50 bg-[#0E111A] p-6 shadow-[0_0_50px_rgba(37,99,235,0.28)]">
            <button
              type="button"
              onClick={() => setVerifyModalOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#CCFF00]/40 bg-[#CCFF00]/10">
                <ShieldCheck className="h-5 w-5 text-[#CCFF00]" />
              </div>
              <h3 className="mt-3 text-base font-semibold text-white">
                Verify Gmail Mailbox
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Verify IMAP/SMTP connection for{" "}
                <span className="font-medium text-white">{email}</span>
              </p>
            </div>

            {verifyError && (
              <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {verifyError}
              </div>
            )}

            {verified && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Mailbox verified successfully!</span>
              </div>
            )}

            <div className="mt-5 flex items-center gap-3">
              {verified ? (
                <button
                  type="button"
                  onClick={() => setVerifyModalOpen(false)}
                  className="flex-1 rounded-xl border border-white/15 bg-white/[0.03] py-2.5 text-xs font-semibold text-slate-300 hover:border-white/30 hover:text-white transition-colors"
                >
                  DONE
                </button>
              ) : (
                <button
                  type="button"
                  disabled={verifying}
                  onClick={handleVerify}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#CCFF00] py-2.5 text-xs font-bold tracking-wider text-[#0A0B10] shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:bg-[#d8ff33] disabled:opacity-60 transition-all"
                >
                  {verifying ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <span>VERIFY NOW</span>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
