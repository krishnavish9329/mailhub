"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Layers, LogOut, Mail, Settings } from "lucide-react";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: "dashboard" | "mailboxes" | "providers" | "settings";
  badge?: string;
}

export interface DashboardUser {
  name: string;
  handle: string;
  email: string;
}

interface DashboardSidebarProps {
  user: DashboardUser;
}

const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = [
  {
    label: "Dashboard",
    href: "/email/dashboard/email-dashboard",
    icon: "dashboard",
  },
  {
    label: "Mailbox",
    href: "/email/dashboard/mailbox",
    icon: "mailboxes",
    badge: "1/1",
  },
  {
    label: "Providers",
    href: "/email/dashboard/email-dashboard#providers",
    icon: "providers",
  },
  {
    label: "Settings",
    href: "/email/dashboard/email-dashboard#settings",
    icon: "settings",
  },
];

const ICONS = {
  dashboard: LayoutGrid,
  mailboxes: Mail,
  providers: Layers,
  settings: Settings,
};

/**
 * Reusable dashboard sidebar with centralized navigation links and active route detection.
 */
export default function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="relative z-10 w-full lg:w-[250px] shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0B0D14]/90 flex flex-col justify-between p-4 sm:p-5">
      <div>
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 px-2 py-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2563EB]/60 bg-[#12151E] shadow-[0_0_15px_rgba(37,99,235,0.35)]">
            <Mail className="h-4 w-4 text-[#CCFF00]" />
          </div>
          <span className="text-sm font-semibold tracking-[0.22em] text-white">
            MAIL
          </span>
        </Link>

        {/* Navigation */}
        <nav aria-label="Dashboard Navigation" className="mt-6 space-y-1.5">
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#1D63FF] text-white shadow-[0_0_20px_rgba(29,99,255,0.35)]"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Profile & Logout */}
      <div className="mt-6 lg:mt-0 rounded-2xl border border-white/10 bg-[#11141E]/90 p-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#CCFF00] text-xs font-bold text-[#0A0B10]">
            {user.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              {user.name}
            </p>
            <p className="truncate text-[11px] text-slate-400">{user.handle}</p>
            <p className="truncate text-[10px] text-slate-500">{user.email}</p>
          </div>
        </div>

        <Link
          href="/email/login"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] py-2 text-[11px] font-semibold tracking-wider text-slate-300 hover:border-white/30 hover:text-white transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>LOGOUT</span>
        </Link>
      </div>
    </aside>
  );
}
