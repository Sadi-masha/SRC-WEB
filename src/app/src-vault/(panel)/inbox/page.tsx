"use client";

import { useEffect, useState } from "react";

interface MembershipRow {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  district: string;
  preferred_department: string;
  preferred_sub_department: string;
  institution: string;
  relevant_achievement: string;
  technical_skill_area: string;
  commitment_agreed: boolean;
  motivation: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

interface InquiryRow {
  id: string;
  name: string;
  email: string;
  enquiry_type: string;
  message: string;
  status: "unread" | "read" | "replied";
  created_at: string;
}

export default function VaultInboxPage() {
  const [tab, setTab] = useState<"applications" | "inquiries">("applications");
  const [applications, setApplications] = useState<MembershipRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/src-vault/inbox");
    const json = await res.json();
    if (json.ok) {
      setApplications(json.applications ?? []);
      setInquiries(json.inquiries ?? []);
    }
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/src-vault/inbox")
      .then((r) => r.json())
      .then((json) => {
        if (!active) return;
        if (json.ok) {
          setApplications(json.applications ?? []);
          setInquiries(json.inquiries ?? []);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function updateStatus(
    type: "application" | "inquiry",
    id: string,
    status: string
  ) {
    const res = await fetch("/api/src-vault/inbox", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id, status }),
    });
    if (res.ok) await load();
  }

  async function removeItem(type: "application" | "inquiry", id: string) {
    if (!confirm("Delete this submission permanently?")) return;
    const res = await fetch(
      `/api/src-vault/inbox?type=${type}&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) await load();
  }

  const pendingCount = applications.filter((a) => a.status === "pending").length;
  const unreadCount = inquiries.filter((i) => i.status === "unread").length;

  return (
    <div>
      <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
        Inbox &amp; Submissions
      </h1>
      <p className="mt-1 text-[14px] text-ink-variant">
        Review Join Us applications and Contact inquiries saved directly in Supabase alongside Resend emails.
      </p>

      <div className="mt-6 flex gap-6 border-b border-hairline">
        <button
          type="button"
          onClick={() => setTab("applications")}
          className={`cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium ${
            tab === "applications"
              ? "border-ink text-ink"
              : "border-transparent text-ink-muted hover:text-ink"
          }`}
        >
          Membership Applications ({applications.length} · {pendingCount} pending)
        </button>
        <button
          type="button"
          onClick={() => setTab("inquiries")}
          className={`cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium ${
            tab === "inquiries"
              ? "border-ink text-ink"
              : "border-transparent text-ink-muted hover:text-ink"
          }`}
        >
          Contact Inquiries ({inquiries.length} · {unreadCount} unread)
        </button>
      </div>

      {loading ? (
        <p className="mt-8 text-[14px] text-ink-muted">Loading inbox...</p>
      ) : tab === "applications" ? (
        <div className="mt-6 space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="rounded-[6px] border border-hairline bg-surface-lowest p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono-tabular rounded-[4px] px-2 py-0.5 text-[10.5px] font-medium uppercase ${
                        app.status === "approved"
                          ? "bg-success text-white"
                          : app.status === "rejected"
                            ? "bg-error/10 text-error"
                            : "bg-copper-container text-copper-ink"
                      }`}
                    >
                      {app.status}
                    </span>
                    <span className="font-mono-tabular text-[11px] uppercase text-ink-muted">
                      {app.preferred_department} · {app.preferred_sub_department} · {app.district}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-[19px] font-semibold text-ink">
                    {app.full_name} — <span className="font-normal text-ink-variant">{app.institution}</span>
                  </h2>

                  <div className="mt-1 font-mono-tabular text-[12px] text-ink-muted">
                    {app.email} · {app.phone} · Skill: {app.technical_skill_area}
                  </div>

                  <div className="mt-3 space-y-2 text-[13.5px] text-ink-variant">
                    <p>
                      <strong className="text-ink">01 · Achievement:</strong>{" "}
                      {app.relevant_achievement}
                    </p>
                    <p>
                      <strong className="text-ink">03 · Goals:</strong> {app.motivation}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus("application", app.id, "approved")}
                    className="cursor-pointer rounded-[4px] bg-ink px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#2f3133]"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus("application", app.id, "rejected")}
                    className="cursor-pointer rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-1.5 text-[12.5px] font-medium text-error hover:border-error"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem("application", app.id)}
                    className="cursor-pointer px-2 py-1.5 text-[12px] text-ink-muted hover:text-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {applications.length === 0 && (
            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-10 text-center text-[14px] text-ink-muted">
              No membership applications yet.
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="rounded-[6px] border border-hairline bg-surface-lowest p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono-tabular rounded-[4px] px-2 py-0.5 text-[10.5px] font-medium uppercase ${
                        inq.status === "replied"
                          ? "bg-success text-white"
                          : inq.status === "read"
                            ? "bg-surface-container text-ink-variant"
                            : "bg-copper-container text-copper-ink"
                      }`}
                    >
                      {inq.status}
                    </span>
                    <span className="font-mono-tabular text-[11px] uppercase text-ink-muted">
                      {inq.enquiry_type}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-[18px] font-semibold text-ink">
                    {inq.name}
                  </h2>
                  <a
                    href={`mailto:${inq.email}`}
                    className="font-mono-tabular text-[12px] text-copper hover:underline"
                  >
                    {inq.email}
                  </a>
                  <p className="mt-2.5 whitespace-pre-wrap text-[14px] text-ink-variant">
                    {inq.message}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus("inquiry", inq.id, "read")}
                    className="cursor-pointer rounded-[4px] border border-hairline px-3 py-1.5 text-[12.5px] font-medium text-ink"
                  >
                    Mark Read
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus("inquiry", inq.id, "replied")}
                    className="cursor-pointer rounded-[4px] bg-ink px-3 py-1.5 text-[12.5px] font-medium text-white"
                  >
                    Replied
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem("inquiry", inq.id)}
                    className="cursor-pointer px-2 py-1.5 text-[12px] text-ink-muted hover:text-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {inquiries.length === 0 && (
            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-10 text-center text-[14px] text-ink-muted">
              No contact inquiries yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
