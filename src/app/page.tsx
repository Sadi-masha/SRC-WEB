import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Cpu, Globe2, Users } from "lucide-react";
import { GsapReveal } from "@/components/GsapReveal";
import { HomeHero } from "@/components/HomeHero";
import { StatsStrip } from "@/components/StatsStrip";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, projects, achievements, olympiads, allEvents] = await Promise.all([
    liveClubData.getSiteSettings(),
    liveClubData.getFeaturedProjects(),
    liveClubData.getFeaturedAchievements(),
    liveClubData.getOlympiads(),
    liveClubData.getEvents(),
  ]);
  const events = allEvents.filter((e) => e.featured);

  const featuredOlympiad = olympiads[0];
  const featuredSeminar = events.find((e) => e.eventType === "Seminar") ?? events[0];

  const statItems = [
    {
      value: String(settings.stats.projectsCount).padStart(2, "0"),
      numericTarget: settings.stats.projectsCount,
      label: "Club Projects",
    },
    {
      value: settings.stats.awardsDisplay,
      numericTarget: 10,
      suffix: "+",
      label: "National & Global Awards",
    },
    {
      value: String(settings.stats.seminarsCount).padStart(2, "0"),
      numericTarget: settings.stats.seminarsCount,
      label: "Seminars Conducted",
    },
    {
      value: String(settings.stats.olympiadsCount).padStart(2, "0"),
      numericTarget: settings.stats.olympiadsCount,
      label: "Olympiad Organized",
    },
    {
      value: String(settings.stats.activeMembersCount),
      numericTarget: settings.stats.activeMembersCount,
      label: "Active Members",
    },
  ];

  const benefits = [
    {
      icon: Award,
      title: "100% Unpaid & Independent",
      description:
        "Zero membership fees. Every student contributes purely out of engineering curiosity and shared ownership.",
    },
    {
      icon: Cpu,
      title: "Sylhet Office & Lab Hub",
      description: `Located at ${settings.address} with collaborative hardware prototyping, sensor kits, and peer reviews.`,
    },
    {
      icon: Users,
      title: "Dedicated Mentorship",
      description:
        "Guided build sprints, competition preparation, and international invention showcase documentation.",
    },
    {
      icon: Globe2,
      title: "National & Global Reach",
      description:
        "Headquartered in Sylhet while welcoming remote collaborators and hosting nationwide online Olympiads.",
    },
  ];

  return (
    <div>
      <HomeHero settings={settings} />

      <StatsStrip items={statItems} />

      {/* Featured Projects */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[28px] font-semibold tracking-tight text-ink sm:text-[34px]">
                Featured projects
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-variant">
                Recent builds across robotics, embedded IoT, healthcare AI, and edtech software.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-copper"
            >
              <span>View all projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <GsapReveal className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="gsap-item group flex flex-col rounded-[6px] border border-hairline bg-surface-lowest p-5 transition-colors duration-150 hover:border-ink"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                      {project.mainDepartment} · {project.subDepartment}
                    </span>
                    <h3 className="mt-1 font-display text-[20px] font-semibold text-ink">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>

                <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-low">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <p className="mt-4 text-[14px] leading-relaxed text-ink-variant">
                  {project.shortDescription}
                </p>

                <div className="mt-auto pt-4">
                  <div className="font-mono-tabular border-t border-hairline pt-3 text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {project.highlightTag}
                  </div>
                </div>
              </Link>
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* Representing Bangladesh */}
      <section className="border-y border-hairline bg-surface-low py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[28px] font-semibold tracking-tight text-ink sm:text-[34px]">
                Representing Bangladesh
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-variant">
                Selected milestones from international invention competitions and national STEM finals.
              </p>
            </div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-copper"
            >
              <span>Full achievement record</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <GsapReveal className="mt-8 grid gap-5 md:grid-cols-3">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="gsap-item flex flex-col rounded-[6px] border border-hairline bg-surface-lowest p-5"
              >
                <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                  {item.scope} · {item.outcome}
                </span>
                <h3 className="mt-2 font-display text-[18px] font-semibold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-ink-variant">
                  {item.summary}
                </p>
                <div className="font-mono-tabular mt-5 border-t border-hairline pt-3 text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  {item.dateLabel} · {item.projectTitle}
                </div>
              </div>
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* Upcoming Olympiads & Events */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[28px] font-semibold tracking-tight text-ink sm:text-[34px]">
                Upcoming Olympiads &amp; Events
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-variant">
                Nationwide online STEM competitions and student outreach seminars.
              </p>
            </div>
            <div className="flex items-center gap-5 text-[13px] font-medium">
              <Link href="/olympiads" className="text-ink hover:text-copper">
                All Olympiads
              </Link>
              <Link href="/events" className="text-ink hover:text-copper">
                All Events
              </Link>
            </div>
          </div>

          <GsapReveal className="mt-8 grid gap-6 md:grid-cols-2">
            {featuredOlympiad && (
              <div className="gsap-item flex flex-col justify-between rounded-[6px] border border-hairline bg-surface-lowest p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular rounded-[4px] bg-copper-container px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-copper-ink">
                      OLYMPIAD · REGISTRATION OPEN
                    </span>
                    <span className="font-mono-tabular text-[12px] text-ink-muted">
                      {featuredOlympiad.eventDateLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[22px] font-semibold text-ink">
                    {featuredOlympiad.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-variant">
                    {featuredOlympiad.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {featuredOlympiad.venue} · {featuredOlympiad.feeLabel}
                  </span>
                  <Link
                    href={`/olympiads/${featuredOlympiad.slug}`}
                    className="rounded-[4px] bg-copper px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#8c311d]"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            )}

            {featuredSeminar && (
              <div className="gsap-item flex flex-col justify-between rounded-[6px] border border-hairline bg-surface-lowest p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular rounded-[4px] border border-hairline bg-surface-low px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-variant">
                      {featuredSeminar.eventType.toUpperCase()} · {featuredSeminar.status.toUpperCase()}
                    </span>
                    <span className="font-mono-tabular text-[12px] text-ink-muted">
                      {featuredSeminar.dateLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[22px] font-semibold text-ink">
                    {featuredSeminar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-variant">
                    {featuredSeminar.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {featuredSeminar.location}
                  </span>
                  <Link
                    href="/events"
                    className="rounded-[4px] border border-hairline bg-surface-lowest px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-ink"
                  >
                    View Events
                  </Link>
                </div>
              </div>
            )}
          </GsapReveal>
        </div>
      </section>

      {/* Why Builders Join */}
      <section className="border-t border-hairline bg-surface-low/50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">
              Why builders join Sylhet Robotics Club
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-variant">
              We operate independently without membership fees so any dedicated student in
              Sylhet and across Bangladesh can access mentorship, projects, and national
              competitions.
            </p>
            <Link
              href="/join"
              className="mt-6 inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#2f3133]"
            >
              <span>Apply for Membership</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GsapReveal className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="gsap-item rounded-[6px] border border-hairline bg-surface-lowest p-5"
                >
                  <Icon className="h-4 w-4 text-copper" />
                  <h3 className="mt-3 font-display text-[17px] font-semibold text-ink">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-variant">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </GsapReveal>
        </div>
      </section>
    </div>
  );
}
