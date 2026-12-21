import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import VerifyOtpForm from "@/components/auth/VerifyOtpForm";

export default function VerifyOtpPage() {
  return (
    <AuthShell
      backHref="/email/create_account"
      backLabel="Back to Registration"
      topRight={
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E111A]/80 px-3.5 py-1.5 text-[11px] tracking-wider text-slate-300">
          <span className="h-2 w-2 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]" />
          <span className="font-semibold text-white">VERIFY OTP</span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-400">STEP 2 OF 3</span>
        </div>
      }
      title="Verify OTP"
      subtitle="We sent a 6-digit code to"
      footerNote="Instant secure OTP verification & AES-256 encryption"
    >
      <Suspense fallback={<div className="h-44" />}>
        <VerifyOtpForm />
      </Suspense>
    </AuthShell>
  );
}
