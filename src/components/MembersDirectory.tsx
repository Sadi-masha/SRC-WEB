"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Globe, Mail, UserRound } from "lucide-react";
import type { MainDepartment, TeamMember } from "@/types/club";

const filters: Array<"All" | MainDepartment> = ["All", "Hardware", "Software"];

function MemberCard({ member }: { member: TeamMember }) {
  const socials = member.socials ?? {};
  const hasSocials = Boolean(
    socials.email || socials.github || socials.linkedin || socials.facebook || socials.website
  );

  return (
    <article className="flex flex-col rounded-[6px] border border-hairline bg-surface-lowest p-5 transition-colors duration-150 hover:border-ink">
      <div className="flex items-start gap-4">
        {/* Member photo (falls back cleanly to a minimalist portrait frame until photo is uploaded) */}
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-hairline bg-surface-low">
          {member.avatarUrl ? (
            <Image
              src={member.avatarUrl}
              alt={member.fullName}
              fill
              sizes="64px"
              className="scale-[1.08] object-cover"
            />
          ) : (
            <UserRound className="h-6 w-6 text-ink-muted" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="font-mono-tabular text-[10.5px] font-medium uppercase tracking-[0.12em] text-copper">
            {member.mainDepartment} Dept
          </div>
          <h3 className="mt-0.5 truncate font-display text-[17px] font-semibold text-ink">
            {member.fullName}
          </h3>
          <p className="mt-0.5 text-[13px] font-medium text-ink-variant">
            {member.role}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-hairline pt-3.5 text-[12.5px]">
        <div className="flex justify-between gap-3">
          <span className="text-ink-muted">Team</span>
          <span className="text-right font-medium text-ink">{member.subDepartment}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-ink-muted">Chapter</span>
          <span className="text-right text-ink-variant">{member.chapter}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-ink-muted">Batch</span>
          <span className="font-mono-tabular text-right text-ink-variant">{member.batch}</span>
        </div>
      </div>

      {member.bio && (
        <p className="mt-3 text-[12.5px] leading-relaxed text-ink-muted">{member.bio}</p>
      )}

      {/* Social links row */}
      <div className="mt-auto pt-4">
        <div className="flex flex-wrap items-center gap-2 border-t border-hairline pt-3">
          {hasSocials ? (
            <>
              {socials.email && (
                <a
                  href={`mailto:${socials.email}`}
                  aria-label={`${member.fullName} email`}
                  className="inline-flex h-7 items-center gap-1.5 rounded-[4px] border border-hairline bg-surface-low px-2.5 text-[11.5px] font-medium text-ink-variant transition-colors hover:border-ink hover:text-ink"
                >
                  <Mail className="h-3 w-3" />
                  <span>Email</span>
                </a>
              )}
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.fullName} GitHub`}
                  className="font-mono-tabular inline-flex h-7 items-center rounded-[4px] border border-hairline bg-surface-low px-2.5 text-[11px] font-medium text-ink-variant transition-colors hover:border-ink hover:text-ink"
                >
                  GitHub
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.fullName} LinkedIn`}
                  className="font-mono-tabular inline-flex h-7 items-center rounded-[4px] border border-hairline bg-surface-low px-2.5 text-[11px] font-medium text-ink-variant transition-colors hover:border-ink hover:text-ink"
                >
                  LinkedIn
                </a>
              )}
              {socials.facebook && (
                <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.fullName} Facebook`}
                  className="font-mono-tabular inline-flex h-7 items-center rounded-[4px] border border-hairline bg-surface-low px-2.5 text-[11px] font-medium text-ink-variant transition-colors hover:border-ink hover:text-ink"
                >
                  Facebook
                </a>
              )}
              {socials.website && (
                <a
                  href={socials.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.fullName} website`}
                  className="inline-flex h-7 items-center gap-1 rounded-[4px] border border-hairline bg-surface-low px-2.5 text-[11.5px] font-medium text-ink-variant transition-colors hover:border-ink hover:text-ink"
                >
                  <Globe className="h-3 w-3" />
                  <span>Site</span>
                </a>
              )}
            </>
          ) : (
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              Social links pending
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function MembersDirectory({ members }: { members: TeamMember[] }) {
  const [activeDept, setActiveDept] = useState<"All" | MainDepartment>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      const deptMatch = activeDept === "All" || m.mainDepartment === activeDept;
      const textMatch =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.subDepartment.toLowerCase().includes(q) ||
        m.chapter.toLowerCase().includes(q);
      return deptMatch && textMatch;
    });
  }, [members, activeDept, query]);

  const leadership = filtered.filter((m) => m.tier === "leadership");
  const regularMembers = filtered.filter((m) => m.tier === "member");

  return (
    <div>
      {/* Simple filter & search toolbar */}
      <div className="mt-8 flex flex-col justify-between gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {filters.map((dept) => {
            const active = activeDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`cursor-pointer rounded-[4px] border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-hairline bg-surface-lowest text-ink-variant hover:border-ink hover:text-ink"
                }`}
              >
                {dept === "All" ? `All (${members.length})` : `${dept} Dept`}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, role, or team..."
          aria-label="Search club members"
          className="w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-1.5 text-[13.5px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none sm:w-72"
        />
      </div>

      {/* Leadership section */}
      {leadership.length > 0 && (
        <section className="mt-10">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-[22px] font-semibold text-ink">
              Leadership &amp; Department Leads
            </h2>
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {leadership.length} PROFILES
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {leadership.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>
      )}

      {/* General members section */}
      {regularMembers.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-[22px] font-semibold text-ink">
              Club Members
            </h2>
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {regularMembers.length} MEMBERS
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {regularMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <div className="mt-10 rounded-[6px] border border-hairline bg-surface-lowest p-10 text-center">
          <p className="text-[14px] text-ink-variant">
            No members match your search or department filter.
          </p>
        </div>
      )}
    </div>
  );
}
