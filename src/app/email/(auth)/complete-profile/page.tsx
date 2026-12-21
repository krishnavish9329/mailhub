import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import CompleteProfileForm from "@/components/auth/CompleteProfileForm";

export default function CompleteProfilePage() {
  return (
    <AuthShell
      backHref="/email/verify-otp"
      backLabel="Back to Verification"
      topRight={
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E111A]/80 px-3.5 py-1.5 text-[11px] tracking-wider text-slate-300">
          <span className="h-2 w-2 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]" />
          <span className="text-slate-400">STEP 2 OF 2:</span>
          <span className="font-semibold text-white">COMPLETE PROFILE</span>
        </div>
      }
      title="Complete Profile"
      subtitle="Set up your workspace identity"
      footerNote="Your secure Gmail workspace is being configured"
    >
      <Suspense fallback={<div className="h-64" />}>
        <CompleteProfileForm />
      </Suspense>
    </AuthShell>
  );
}
