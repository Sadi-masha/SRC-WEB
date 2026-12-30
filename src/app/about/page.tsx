import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Users } from "lucide-react";
import { GsapReveal } from "@/components/GsapReveal";
import { MemberRoster } from "@/components/MemberRoster";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About & Departments",
  description:
    "Story, mission, vision, Hardware & Software main departments (19 sub-teams), and 30+ member roster of Sylhet Robotics Club.",
};

export default async function AboutPage() {
  const [settings, departments, members] = await Promise.all([
    liveClubData.getSiteSettings(),
    liveClubData.getDepartments(),
    liveClubData.getTeamMembers(),
  ]);
  const leadership = members.filter((m) => m.tier === "leadership");

  const facilities = [
    {
      icon: Cpu,
      title: "Hardware & Embedded Bench",
      description:
        "Robotics chassis building, PCB design, Arduino/ESP32/STM32 microcontrollers, sensors, and IoT hardware kits.",
    },
    {
      icon: Layers,
      title: "Software & AI Stack",
      description:
        "AI/ML models, computer vision pipelines, web & mobile apps, cloud APIs, cybersecurity, and simulation R&D.",
    },
    {
      icon: Users,
      title: "Mentorship & Build Sprints",
      description: `Peer reviews and competition prep coordinated from our office at ${settings.address}.`,
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Story + Mission/Vision */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
              OUR STORY · INDEPENDENT &amp; UNPAID
            </span>
            <h1 className="mt-3 font-display text-[34px] leading-[1.12] font-semibold tracking-tight text-ink sm:text-[44px]">
              Built by students who wanted a real robotics lab in Sylhet.
            </h1>
            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink-variant">
              {settings.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <p className="font-mono-tabular mt-4 text-[12px] font-medium uppercase tracking-[0.12em] text-copper">
              {settings.motto}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:content-start">
            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
              <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
                MISSION
              </span>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-ink-variant">
                {settings.missions.map((m) => (
                  <li key={m} className="flex gap-2">
                    <span className="font-mono-tabular text-copper">·</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
              <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
                VISION
              </span>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-variant">
                {settings.vision}
              </p>
              <div className="mt-6 border-t border-hairline pt-4">
                <div className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  OFFICE LOCATION
                </div>
                <div className="mt-1 text-[13.5px] font-medium text-ink">
                  {settings.address}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lab Hero Banner */}
        <div className="mt-10 overflow-hidden rounded-[8px] border border-hairline bg-surface-lowest">
          <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
            <Image
              src={settings.heroImage}
              alt="Sylhet Robotics Club Engineering Lab"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Facilities */}
        <section className="mt-16">
          <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-[30px]">
            Facilities &amp; Support
          </h2>
          <p className="mt-1 text-[14.5px] text-ink-variant">
            Accessible to active club members at {settings.address} and via online build sessions.
          </p>

          <GsapReveal className="mt-6 grid gap-5 md:grid-cols-3">
            {facilities.map((fac) => {
              const Icon = fac.icon;
              return (
                <div
                  key={fac.title}
                  className="gsap-item rounded-[6px] border border-hairline bg-surface-lowest p-5"
                >
                  <Icon className="h-4 w-4 text-copper" />
                  <h3 className="mt-3 font-display text-[17px] font-semibold text-ink">
                    {fac.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-variant">
                    {fac.description}
                  </p>
                </div>
              );
            })}
          </GsapReveal>
        </section>

        {/* Main Departments (Hardware & Software) + 19 Sub-Departments */}
        <section id="departments" className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-[30px]">
                Hardware &amp; Software Departments
              </h2>
              <p className="mt-1 text-[14.5px] text-ink-variant">
                Every club team operates under our two main divisions: Hardware (9 sub-teams)
                and Software (10 sub-teams).
              </p>
            </div>
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              2 MAIN DEPTS · 19 SUB-TEAMS
            </span>
          </div>

          <GsapReveal className="mt-6 grid gap-6 lg:grid-cols-2">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="gsap-item flex flex-col rounded-[6px] border border-hairline bg-surface-lowest p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                    {dept.code}
                  </span>
                  <span className="font-mono-tabular rounded-[4px] border border-hairline bg-surface-low px-2 py-0.5 text-[11px] text-ink-muted">
                    {dept.subDepartments.length} Sub-Teams
                  </span>
                </div>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-ink">
                  {dept.name}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-variant">
                  {dept.summary}
                </p>

                <div className="mt-5 overflow-hidden rounded-[4px] border border-hairline">
                  <table className="w-full border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-hairline bg-surface-low">
                        <th className="font-mono-tabular px-3.5 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                          Team
                        </th>
                        <th className="font-mono-tabular px-3.5 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                          Responsibilities
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                      {dept.subDepartments.map((sub) => (
                        <tr key={sub.id} className="hover:bg-surface-low/50">
                          <td className="px-3.5 py-2.5 font-medium text-ink">
                            {sub.name}
                          </td>
                          <td className="px-3.5 py-2.5 text-ink-variant">
                            {sub.responsibility}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </GsapReveal>
        </section>

        {/* Leadership Placeholders */}
        <section className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-[30px]">
                Executive Leadership
              </h2>
              <p className="mt-1 text-[14.5px] text-ink-variant">
                The six core executive officers leading Sylhet Robotics Club.
              </p>
            </div>
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              6 OFFICERS
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((leader) => (
              <div
                key={leader.id}
                className="gsap-item flex items-center gap-3.5 rounded-[6px] border border-hairline bg-surface-lowest p-4"
              >
                {leader.avatarUrl && (
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-hairline bg-surface-low">
                    <Image
                      src={leader.avatarUrl}
                      alt={leader.fullName}
                      fill
                      sizes="48px"
                      className="scale-[1.08] object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <span className="font-mono-tabular text-[10.5px] font-medium uppercase tracking-[0.12em] text-copper">
                    {leader.mainDepartment}
                  </span>
                  <h3 className="truncate font-display text-[16px] font-semibold text-ink">
                    {leader.fullName}
                  </h3>
                  <div className="text-[12.5px] font-medium text-ink-variant">
                    {leader.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 30+ Members Roster */}
        <section id="members" className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-[30px]">
                Club Members Roster
              </h2>
              <p className="mt-1 text-[14.5px] text-ink-variant">
                All {members.length} active members across Hardware and Software departments.
              </p>
            </div>
            <Link
              href="/members"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-copper"
            >
              <span>Open Full Members Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <MemberRoster members={members} />
        </section>
      </div>
    </div>
  );
}
