"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  Calendar,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";

const navItems = [
  { href: "/src-vault", label: "Dashboard", icon: LayoutDashboard },
  { href: "/src-vault/content", label: "Site Content", icon: SlidersHorizontal },
  { href: "/src-vault/members", label: "Team & Members", icon: Users },
  { href: "/src-vault/projects", label: "Projects", icon: FolderGit2 },
  { href: "/src-vault/achievements", label: "Achievements", icon: Award },
  { href: "/src-vault/events", label: "Events", icon: Calendar },
  { href: "/src-vault/olympiads", label: "Olympiads", icon: GraduationCap },
  { href: "/src-vault/inbox", label: "Inbox", icon: Inbox },
];

interface VaultShellProps {
  children: ReactNode;
  adminName: string;
  adminEmail: string;
  adminUsername: string;
  unreadInboxCount?: number;
}

export function VaultShell({
  children,
  adminName,
  adminEmail,
  adminUsername,
  unreadInboxCount = 0,
}: VaultShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/src-vault") return pathname === "/src-vault";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  async function handleLogout() {
    await fetch("/api/src-vault/auth/logout", { method: "POST" });
    router.replace("/src-vault/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-hairline bg-surface-lowest">
            <Image
              src="/images/logo.png"
              alt="Sylhet Robotics Club emblem"
              fill
              sizes="36px"
              className="scale-[1.34] object-cover"
            />
          </span>
          <div className="leading-tight">
            <div className="font-display text-[15px] font-semibold text-ink">
              SRC Vault
            </div>
            <div className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-copper">
              CONTROL PANEL
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-hairline text-ink lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Nav links */}
      <nav aria-label="Admin" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center justify-between rounded-[6px] px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                active
                  ? "bg-ink text-white"
                  : "text-ink-variant hover:bg-surface-container hover:text-ink"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </span>
              {item.href === "/src-vault/inbox" && unreadInboxCount > 0 && (
                <span
                  className={`font-mono-tabular rounded-[4px] px-1.5 py-0.5 text-[10.5px] font-semibold ${
                    active
                      ? "bg-copper text-white"
                      : "bg-copper-container text-copper-ink"
                  }`}
                >
                  {unreadInboxCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="space-y-3 border-t border-hairline px-4 py-4">
        <Link
          href="/"
          target="_blank"
          className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-hairline bg-surface-lowest px-3 py-2 text-[12.5px] font-medium text-ink transition-colors hover:border-ink"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>View Public Website</span>
        </Link>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-ink">
              {adminName}
            </div>
            <div className="font-mono-tabular truncate text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              {adminUsername} · {adminEmail}
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-hairline bg-surface-lowest text-ink-variant transition-colors hover:border-error hover:text-error"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-hairline bg-surface-low lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 border-r border-hairline bg-surface-low">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-hairline bg-surface-low px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-hairline bg-surface-lowest text-ink"
            aria-label="Open admin menu"
          >
            <Menu className="h-4 w-4" />
          </button>
          <span className="font-display text-[15px] font-semibold text-ink">
            SRC Vault Admin
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-hairline bg-surface-lowest text-ink-variant"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-[1180px] flex-1 px-4 py-8 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
