import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import SetPasswordForm from "@/components/auth/SetPasswordForm";

export default function SetPasswordPage() {
  return (
    <AuthShell
      backHref="/email/verify-otp"
      backLabel="Back to OTP Verification"
      topRight={
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E111A]/80 px-3.5 py-1.5 text-[11px] tracking-wider text-slate-300">
          <span className="h-2 w-2 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]" />
          <span className="font-semibold text-white">SET PASSWORD</span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-400">FINAL STEP</span>
        </div>
      }
      title="Set Password"
      subtitle="Create a strong password for your workspace"
      footerNote="Secure AES-256 encrypted authentication"
    >
      <Suspense fallback={<div className="h-48" />}>
        <SetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
