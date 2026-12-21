import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import CreateAccountForm from "@/components/auth/CreateAccountForm";

export default function CreateAccountPage() {
  return (
    <AuthShell
      backHref="/"
      backLabel="Back to Home"
      topRight={
        <Link
          href="/email/login"
          className="rounded-full border border-[#CCFF00]/35 bg-[#0E111A]/80 px-4 py-1.5 text-xs text-slate-300 hover:border-[#CCFF00]/70 transition-colors"
        >
          Already have an account?{" "}
          <span className="font-medium text-[#CCFF00]">Sign in</span>
        </Link>
      }
      title="Create Account"
      subtitle="Start your unified Gmail workspace"
      footerNote="Instant OTP verification & AES-256 encryption"
    >
      <CreateAccountForm />
    </AuthShell>
  );
}
