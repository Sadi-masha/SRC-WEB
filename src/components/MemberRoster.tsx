"use client";

import { useMemo, useState } from "react";
import type { MainDepartment, TeamMember } from "@/types/club";

const filters: Array<"All" | MainDepartment> = ["All", "Hardware", "Software"];

export function MemberRoster({ members }: { members: TeamMember[] }) {
  const [activeDept, setActiveDept] = useState<"All" | MainDepartment>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      const deptMatch = activeDept === "All" || m.mainDepartment === activeDept;
      const textMatch =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.subDepartment.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.chapter.toLowerCase().includes(q);
      return deptMatch && textMatch;
    });
  }, [members, activeDept, query]);

  return (
    <div className="mt-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {filters.map((dept) => {
            const active = activeDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`cursor-pointer rounded-[4px] border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-hairline bg-surface-lowest text-ink-variant hover:border-ink hover:text-ink"
                }`}
              >
                {dept === "All" ? "All Members" : `${dept} Dept`}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search member, sub-team, or role..."
          aria-label="Search team members"
          className="w-full rounded-[4px] border border-hairline bg-surface-lowest px-3 py-1.5 text-[13px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none sm:w-72"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-[6px] border border-hairline bg-surface-lowest">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead>
            <tr className="border-b border-hairline bg-surface-low">
              <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                #
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                Member
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                Main Dept
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                Sub-Department / Team
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                Responsibilities
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline text-[13.5px]">
            {filtered.map((member, index) => (
              <tr key={member.id} className="hover:bg-surface-low/60">
                <td className="font-mono-tabular px-4 py-3 text-[12px] text-ink-muted">
                  {String(index + 1).padStart(2, "0")}
                </td>
                <td className="px-4 py-3 font-medium text-ink">
                  {member.fullName}
                </td>
                <td className="font-mono-tabular px-4 py-3 text-[12px] font-medium uppercase text-copper">
                  {member.mainDepartment}
                </td>
                <td className="px-4 py-3 font-medium text-ink">
                  {member.subDepartment}
                </td>
                <td className="px-4 py-3 text-ink-variant">{member.role}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[13px] text-ink-muted">
                  No members match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
