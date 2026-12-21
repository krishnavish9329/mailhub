"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { resendRegistrationLink, verifyRegistrationOtp } from "@/api/authActions";

const OTP_LENGTH = 6;

export default function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "Krishna.toss.it@gmail.com";
  const token = searchParams.get("token") || "";

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(48);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((ch, idx) => {
      next[idx] = ch;
    });
    setOtp(next);
    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      setError("Please enter the 6-digit OTP.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await verifyRegistrationOtp({ token, otp: code });
      const params = new URLSearchParams({ email, token });
      router.push(`/email/set-password?${params.toString()}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  const formattedTime = `0:${secondsLeft.toString().padStart(2, "0")}`;

  return (
    <div className="w-full">
      {error && (
        <div className="mb-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {error}
        </div>
      )}
      <p className="mb-4 text-center text-xs font-semibold text-white">{email}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-center gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              placeholder="_"
              aria-label={`OTP digit ${index + 1}`}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className={`h-11 w-11 rounded-xl border bg-[#181C26]/90 text-center text-base font-semibold text-white placeholder-slate-500 focus:outline-none transition-colors ${
                digit
                  ? "border-[#CCFF00]/70 shadow-[0_0_12px_rgba(204,255,0,0.18)]"
                  : "border-white/15 focus:border-[#CCFF00]"
              }`}
            />
          ))}
        </div>

        <div className="text-center text-xs">
          <p className="text-slate-400">Resend code in {formattedTime}</p>
          <p className="mt-1 text-slate-400">
            Didn&apos;t receive code?{" "}
            <button
              type="button"
              disabled={secondsLeft > 0}
              onClick={async () => {
                await resendRegistrationLink(email);
                setSecondsLeft(48);
              }}
              className="font-medium text-[#CCFF00] hover:underline disabled:opacity-50"
            >
              Resend OTP
            </button>
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#CCFF00] py-2.5 text-xs font-bold tracking-[0.14em] text-[#0A0B10] shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:bg-[#d8ff33] disabled:opacity-60 transition-all"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>VERIFY &amp; CONTINUE</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
