import React from "react";
import DashboardNavbar from "@/components/layout/DashboardNavbar";
import DashboardSidebar, {
  DashboardUser,
} from "@/components/layout/DashboardSidebar";

export type { DashboardUser };

interface DashboardShellProps {
  title: string;
  subtitle: string;
  user: DashboardUser;
  children: React.ReactNode;
}

/**
 * Reusable single-viewport dashboard shell composing sidebar, navbar, and main content area.
 */
export default function DashboardShell({
  title,
  subtitle,
  user,
  children,
}: DashboardShellProps) {
  return (
    <div className="relative min-h-dvh lg:h-dvh w-full bg-[#0A0B10] text-white overflow-x-hidden lg:overflow-hidden flex flex-col lg:flex-row">
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-[380px] w-[380px] rounded-full bg-[#2563EB]/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 h-[420px] w-[420px] rounded-full bg-[#2563EB]/20 blur-[150px]"
      />

      <DashboardSidebar user={user} />

      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        <DashboardNavbar title={title} subtitle={subtitle} />

        <main className="flex-1 overflow-y-auto px-5 sm:px-8 py-5 flex items-start lg:items-center justify-center">
          <div className="w-full max-w-[1040px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
