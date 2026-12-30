"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, FolderGit2, Mail, UserPlus } from "lucide-react";

interface DashboardData {
  counts: {
    pendingApplications: number;
    unreadMessages: number;
    members: number;
    projects: number;
    achievements: number;
    activeEvents: number;
    totalEvents: number;
  };
  recentApplications: Array<{
    id: string;
    full_name: string;
    preferred_department: string;
    preferred_sub_department: string;
    district: string;
    status: string;
    created_at: string;
  }>;
  activeOlympiad: {
    id: string;
    slug: string;
    title: string;
    event_date_label: string;
    deadline_label: string;
    status: string;
    fee_label: string;
  } | null;
}

export default function VaultDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/src-vault/dashboard")
      .then((r) => r.json())
      .then((json) => {
        if (!json.ok) throw new Error(json.message || "Failed to load dashboard.");
        setData(json);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Error loading data"));
  }, []);

  const statusTone = (status: string) => {
    if (status === "approved") return "bg-success text-white";
    if (status === "rejected") return "bg-error/10 text-error";
    return "bg-copper-container text-copper-ink";
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
            Dashboard
          </h1>
          <p className="mt-1 text-[14px] text-ink-variant">
            Live overview of Supabase-backed applications, members, projects, and club activity.
          </p>
        </div>

        <Link
          href="/src-vault/members"
          className="inline-flex items-center gap-2 rounded-[4px] bg-copper px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#8c311d]"
        >
          <span>Manage Members</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {error && (
        <div className="mt-6 rounded-[6px] border border-error/30 bg-error/10 p-4 text-[13.5px] text-error">
          {error}
        </div>
      )}

      {/* KPI cards */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
          <div className="flex items-center justify-between text-ink-muted">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]">
              PENDING APPS
            </span>
            <UserPlus className="h-4 w-4 text-copper" />
          </div>
          <div className="font-mono-tabular mt-3 text-[34px] font-semibold leading-none text-ink">
            {data ? String(data.counts.pendingApplications).padStart(2, "0") : "--"}
          </div>
          <div className="mt-2 text-[12.5px] text-ink-muted">Awaiting review in Inbox</div>
        </div>

        <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
          <div className="flex items-center justify-between text-ink-muted">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]">
              CLUB MEMBERS
            </span>
            <FolderGit2 className="h-4 w-4 text-copper" />
          </div>
          <div className="font-mono-tabular mt-3 text-[34px] font-semibold leading-none text-ink">
            {data ? String(data.counts.members).padStart(2, "0") : "--"}
          </div>
          <div className="mt-2 text-[12.5px] text-ink-muted">
            {data ? `${data.counts.projects} projects · ${data.counts.achievements} awards` : "Loading..."}
          </div>
        </div>

        <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
          <div className="flex items-center justify-between text-ink-muted">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]">
              UNREAD MESSAGES
            </span>
            <Mail className="h-4 w-4 text-copper" />
          </div>
          <div className="font-mono-tabular mt-3 text-[34px] font-semibold leading-none text-ink">
            {data ? String(data.counts.unreadMessages).padStart(2, "0") : "--"}
          </div>
          <div className="mt-2 text-[12.5px] text-ink-muted">Contact form inquiries</div>
        </div>

        <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
          <div className="flex items-center justify-between text-ink-muted">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em]">
              ACTIVE EVENTS
            </span>
            <Calendar className="h-4 w-4 text-copper" />
          </div>
          <div className="font-mono-tabular mt-3 text-[34px] font-semibold leading-none text-ink">
            {data ? String(data.counts.activeEvents).padStart(2, "0") : "--"}
          </div>
          <div className="mt-2 text-[12.5px] text-ink-muted">
            {data ? `${data.counts.totalEvents} total events recorded` : "Loading..."}
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        <div className="rounded-[6px] border border-hairline bg-surface-lowest lg:col-span-8">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
            <h2 className="font-display text-[17px] font-semibold text-ink">
              Recent Membership Applications
            </h2>
            <Link
              href="/src-vault/inbox"
              className="text-[12.5px] font-medium text-copper hover:underline"
            >
              Review all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-hairline bg-surface-low">
                  <th className="font-mono-tabular px-5 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Applicant
                  </th>
                  <th className="font-mono-tabular px-4 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Department
                  </th>
                  <th className="font-mono-tabular px-4 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    District
                  </th>
                  <th className="font-mono-tabular px-5 py-2.5 text-right text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {data?.recentApplications.map((app) => (
                  <tr key={app.id}>
                    <td className="px-5 py-3 font-medium text-ink">{app.full_name}</td>
                    <td className="font-mono-tabular px-4 py-3 text-[12px] uppercase text-copper">
                      {app.preferred_department}
                    </td>
                    <td className="px-4 py-3 text-ink-variant">{app.district}</td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className={`font-mono-tabular inline-flex rounded-[4px] px-2 py-0.5 text-[10.5px] font-medium uppercase ${statusTone(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {data && data.recentApplications.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-[13px] text-ink-muted">
                      No membership applications yet. New submissions from /join appear here automatically.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[17px] font-semibold text-ink">
                Active Olympiad Control
              </h2>
              <span className="font-mono-tabular rounded-[4px] bg-success px-2 py-0.5 text-[10px] font-medium uppercase text-white">
                {data?.activeOlympiad?.status === "registration_open" ? "OPEN" : "ACTIVE"}
              </span>
            </div>

            {data?.activeOlympiad ? (
              <>
                <div className="mt-4 font-display text-[18px] font-semibold text-ink">
                  {data.activeOlympiad.title}
                </div>
                <div className="font-mono-tabular mt-1 text-[11.5px] uppercase text-ink-muted">
                  {data.activeOlympiad.event_date_label} · DEADLINE {data.activeOlympiad.deadline_label}
                </div>
                <div className="mt-5 flex gap-2">
                  <Link
                    href="/src-vault/olympiads"
                    className="flex-1 rounded-[4px] border border-hairline bg-surface-low px-3 py-2 text-center text-[12.5px] font-medium text-ink hover:border-ink"
                  >
                    Manage
                  </Link>
                  <Link
                    href={`/olympiads/${data.activeOlympiad.slug}`}
                    target="_blank"
                    className="flex-1 rounded-[4px] bg-ink px-3 py-2 text-center text-[12.5px] font-medium text-white hover:bg-[#2f3133]"
                  >
                    View Live
                  </Link>
                </div>
              </>
            ) : (
              <p className="mt-3 text-[13px] text-ink-muted">Loading Olympiad status...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
