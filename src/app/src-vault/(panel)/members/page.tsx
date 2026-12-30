"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2, UserPlus, X } from "lucide-react";
import { ImageUploadField } from "@/components/vault/ImageUploadField";
import { departmentsData } from "@/data/site";
import type { MainDepartment, TeamMember } from "@/types/club";

const emptyDraft = (): Partial<TeamMember> => ({
  fullName: "",
  role: "",
  mainDepartment: "Hardware",
  subDepartment: departmentsData[0].subDepartments[0].name,
  chapter: "Temuki, SUST, Sylhet",
  tier: "member",
  bio: "",
  avatarUrl: "",
  socials: {},
  batch: "2026",
  sortOrder: 50,
});

export default function VaultMembersPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [filter, setFilter] = useState<"All" | MainDepartment>("All");
  const [editing, setEditing] = useState<Partial<TeamMember> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const loadMembers = async () => {
    const res = await fetch("/api/src-vault/members");
    const json = await res.json();
    if (json.ok) setMembers(json.members);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/src-vault/members")
      .then((r) => r.json())
      .then((json) => {
        if (active && json.ok) setMembers(json.members);
      });
    return () => {
      active = false;
    };
  }, []);

  const leadership = members.filter((m) => m.tier === "leadership");
  const regular = members.filter(
    (m) => m.tier === "member" && (filter === "All" || m.mainDepartment === filter)
  );

  const subTeams =
    departmentsData.find((d) => d.id === (editing?.mainDepartment ?? "Hardware"))
      ?.subDepartments ?? [];

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setNotice(null);

    const method = isNew ? "POST" : "PUT";
    const res = await fetch("/api/src-vault/members", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      setNotice(json.message || "Failed to save member.");
      return;
    }

    await loadMembers();
    setEditing(null);
    setNotice(isNew ? "Member added to Supabase." : "Member updated on live website.");
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this member permanently?")) return;
    const res = await fetch(`/api/src-vault/members?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadMembers();
      if (editing?.id === id) setEditing(null);
      setNotice("Member removed.");
    }
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
            Team &amp; Members
          </h1>
          <p className="mt-1 text-[14px] text-ink-variant">
            Edit leadership, all {members.length} members, upload photos, and add social links.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsNew(true);
            setEditing(emptyDraft());
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2f3133]"
        >
          <UserPlus className="h-3.5 w-3.5" />
          <span>Add Member</span>
        </button>
      </div>

      {notice && (
        <div className="mt-4 rounded-[6px] border border-hairline bg-surface-low px-4 py-2.5 text-[13px] text-ink">
          {notice}
        </div>
      )}

      {/* Leadership Cards */}
      <section className="mt-7">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[18px] font-semibold text-ink">
            Leadership &amp; Department Leads ({leadership.length})
          </h2>
          <button
            type="button"
            onClick={() => {
              setIsNew(true);
              setEditing({ ...emptyDraft(), tier: "leadership", sortOrder: 1 });
            }}
            className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium text-copper hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Lead</span>
          </button>
        </div>

        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((m) => (
            <div
              key={m.id}
              className="flex flex-col rounded-[6px] border border-hairline bg-surface-lowest p-4"
            >
              <span className="font-mono-tabular text-[10.5px] font-medium uppercase tracking-[0.1em] text-copper">
                {m.mainDepartment} · {m.subDepartment}
              </span>
              <div className="mt-1.5 font-display text-[16px] font-semibold text-ink">
                {m.fullName}
              </div>
              <div className="text-[12px] text-ink-variant">{m.role}</div>
              <div className="mt-4 flex items-center justify-between border-t border-hairline pt-2.5 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false);
                    setEditing({ ...m, socials: m.socials ?? {} });
                  }}
                  className="cursor-pointer font-medium text-ink hover:text-copper"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(m.id)}
                  className="cursor-pointer text-error hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* General Members Table */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="font-display text-[18px] font-semibold text-ink">
            Club Members ({regular.length})
          </h2>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as "All" | MainDepartment)}
            className="rounded-[4px] border border-hairline bg-surface-lowest px-3 py-1.5 text-[12.5px] text-ink"
          >
            <option value="All">All Departments</option>
            <option value="Hardware">Hardware Dept</option>
            <option value="Software">Software Dept</option>
          </select>
        </div>

        <div className="mt-3 overflow-x-auto rounded-[6px] border border-hairline bg-surface-lowest">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-hairline bg-surface-low">
                <th className="font-mono-tabular px-4 py-2.5 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Name
                </th>
                <th className="font-mono-tabular px-4 py-2.5 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Department
                </th>
                <th className="font-mono-tabular px-4 py-2.5 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Sub-Team
                </th>
                <th className="font-mono-tabular px-4 py-2.5 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Role
                </th>
                <th className="font-mono-tabular px-4 py-2.5 text-right text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {regular.map((m) => (
                <tr key={m.id} className="hover:bg-surface-low/50">
                  <td className="px-4 py-2.5 font-medium text-ink">{m.fullName}</td>
                  <td className="font-mono-tabular px-4 py-2.5 text-[11.5px] uppercase text-copper">
                    {m.mainDepartment}
                  </td>
                  <td className="px-4 py-2.5 text-ink-variant">{m.subDepartment}</td>
                  <td className="px-4 py-2.5 text-ink-variant">{m.role}</td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNew(false);
                        setEditing({ ...m, socials: m.socials ?? {} });
                      }}
                      className="mr-3 cursor-pointer font-medium text-ink hover:text-copper"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(m.id)}
                      className="cursor-pointer text-error hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Edit/Create Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[8px] border border-hairline bg-surface-lowest p-6"
          >
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h3 className="font-display text-[20px] font-semibold text-ink">
                {isNew ? "Add Member" : `Edit: ${editing.fullName}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer p-1 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Full Name</label>
                  <input
                    required
                    type="text"
                    value={editing.fullName ?? ""}
                    onChange={(e) => setEditing({ ...editing, fullName: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Role / Title</label>
                  <input
                    required
                    type="text"
                    value={editing.role ?? ""}
                    onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Main Department</label>
                  <select
                    value={editing.mainDepartment ?? "Hardware"}
                    onChange={(e) => {
                      const next = e.target.value as MainDepartment;
                      const firstSub =
                        departmentsData.find((d) => d.id === next)?.subDepartments[0]?.name ?? "";
                      setEditing({ ...editing, mainDepartment: next, subDepartment: firstSub });
                    }}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  >
                    <option value="Hardware">Hardware</option>
                    <option value="Software">Software</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-ink">Sub-Department</label>
                  <select
                    value={editing.subDepartment ?? ""}
                    onChange={(e) => setEditing({ ...editing, subDepartment: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  >
                    {subTeams.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Tier</label>
                  <select
                    value={editing.tier ?? "member"}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        tier: e.target.value as "leadership" | "member",
                      })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  >
                    <option value="member">Member</option>
                    <option value="leadership">Leadership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Chapter</label>
                  <input
                    type="text"
                    value={editing.chapter ?? ""}
                    onChange={(e) => setEditing({ ...editing, chapter: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Batch</label>
                  <input
                    type="text"
                    value={editing.batch ?? "2026"}
                    onChange={(e) => setEditing({ ...editing, batch: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Member Photo"
                folder="members"
                value={editing.avatarUrl ?? ""}
                onChange={(url) => setEditing({ ...editing, avatarUrl: url })}
              />

              <div>
                <label className="block text-[12px] font-medium text-ink">Bio (optional)</label>
                <textarea
                  rows={2}
                  value={editing.bio ?? ""}
                  onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
                  className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                />
              </div>

              {/* Social Links */}
              <div className="border-t border-hairline pt-3">
                <div className="font-mono-tabular mb-2 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  SOCIAL LINKS
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(["email", "github", "linkedin", "facebook", "website"] as const).map(
                    (key) => (
                      <div key={key}>
                        <label className="block text-[11.5px] font-medium capitalize text-ink-variant">
                          {key}
                        </label>
                        <input
                          type={key === "email" ? "email" : "url"}
                          value={editing.socials?.[key] ?? ""}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              socials: { ...(editing.socials ?? {}), [key]: e.target.value },
                            })
                          }
                          placeholder={key === "email" ? "member@gmail.com" : "https://..."}
                          className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-1.5 text-[12.5px]"
                        />
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
              {!isNew && editing.id ? (
                <button
                  type="button"
                  onClick={() => handleDelete(editing.id!)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-error hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="cursor-pointer rounded-[4px] border border-hairline px-4 py-2 text-[13px] font-medium text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="cursor-pointer rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Member"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
