import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, FileDown } from "lucide-react";
import { OlympiadCountdown } from "@/components/OlympiadCountdown";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Olympiads",
  description:
    "STEM Olympiad 2027 by Robo Kids Academy and Sylhet Robotics Club — registration, guidelines, and syllabus.",
};

export default async function OlympiadsPage() {
  const [olympiads, pastOlympiads] = await Promise.all([
    liveClubData.getOlympiads(),
    liveClubData.getPastOlympiads(),
  ]);
  const featured = olympiads[0];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
          ORGANIZING &amp; REGISTRATION · BANGLADESH
        </span>
        <h1 className="mt-3 font-display text-[36px] font-semibold tracking-tight text-ink sm:text-[44px]">
          Olympiads
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-variant">
          Nationwide STEM and Robotics Olympiads organized by Sylhet Robotics Club. Open to
          students across Bangladesh—view tracks, download official syllabi, or register
          directly through Google Forms.
        </p>

        {/* Featured STEM Olympiad 2027 */}
        {featured && (
          <section className="mt-8 grid gap-8 rounded-[8px] border border-hairline bg-surface-lowest p-6 lg:grid-cols-12 lg:p-8">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-tabular rounded-[4px] bg-copper-container px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-copper-ink">
                    FEATURED · REGISTRATION OPEN
                  </span>
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {featured.editionLabel}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-[28px] font-semibold tracking-tight text-ink sm:text-[34px]">
                  {featured.title}
                </h2>
                <p className="mt-1 text-[13px] font-medium text-copper">
                  {featured.coOrganizer}
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-variant">
                  {featured.summary}
                </p>

                {/* Metrics row */}
                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-hairline py-4 sm:grid-cols-4">
                  <div>
                    <OlympiadCountdown targetISO={featured.eventDateISO} />
                    <div className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      DAYS LEFT
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-[20px] font-semibold text-ink sm:text-[22px]">
                      {featured.eventDateLabel}
                    </div>
                    <div className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      EVENT DATE
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-[20px] font-semibold text-ink sm:text-[22px]">
                      ONLINE
                    </div>
                    <div className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      NATIONWIDE
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-[20px] font-semibold text-copper sm:text-[22px]">
                      150 BDT
                    </div>
                    <div className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      DEADLINE {featured.deadlineLabel}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/olympiads/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-copper px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#8c311d]"
                >
                  <span>Registration &amp; Full Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={featured.documents[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[4px] border border-hairline bg-surface-lowest px-4 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Quiz Syllabus PDF</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-hairline bg-surface-low lg:h-full">
                <Image
                  src={featured.posterImage}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-contain p-2"
                />
              </div>
            </div>
          </section>
        )}

        {/* All Active & Upcoming Olympiads (shows when > 1 Olympiad exists) */}
        {olympiads.length > 1 && (
          <section className="mt-12">
            <h2 className="font-display text-[24px] font-semibold text-ink">
              All Active &amp; Upcoming Olympiads
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {olympiads.map((item) => (
                <Link
                  key={item.id}
                  href={`/olympiads/${item.slug}`}
                  className="group flex flex-col justify-between rounded-[6px] border border-hairline bg-surface-lowest p-5 transition-colors hover:border-ink"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                        {item.eventDateLabel} · {item.venue}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-ink" />
                    </div>
                    <h3 className="mt-2 font-display text-[19px] font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-variant">
                      {item.summary}
                    </p>
                  </div>
                  <div className="font-mono-tabular mt-4 border-t border-hairline pt-3 text-[11px] uppercase tracking-[0.1em] text-ink">
                    OPEN OLYMPIAD PAGE →
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 3 Direct Registration Portals */}
        {featured && (
          <section className="mt-12">
            <h2 className="font-display text-[24px] font-semibold text-ink">
              Direct Registration Forms (STEM Olympiad 2027)
            </h2>
            <p className="mt-1 text-[14px] text-ink-variant">
              Choose your registration track below—participants, campus ambassadors, or partner clubs.
            </p>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {featured.registrationLinks.map((reg) => (
                <a
                  key={reg.id}
                  href={reg.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-[6px] border border-hairline bg-surface-lowest p-5 transition-colors hover:border-ink"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                        {reg.audience}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-ink" />
                    </div>
                    <h3 className="mt-2 font-display text-[18px] font-semibold text-ink">
                      {reg.label}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-variant">
                      {reg.description}
                    </p>
                  </div>

                  <span
                    className={`mt-5 inline-flex items-center justify-center gap-2 rounded-[4px] px-4 py-2 text-[13px] font-medium ${
                      reg.variant === "primary"
                        ? "bg-copper text-white group-hover:bg-[#8c311d]"
                        : "border border-hairline bg-surface-low text-ink group-hover:border-ink"
                    }`}
                  >
                    <span>Open Google Form</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Past Olympiads */}
        <section className="mt-16">
          <h2 className="font-display text-[24px] font-semibold text-ink">
            Past Olympiads Organized
          </h2>
          <div className="mt-5 overflow-x-auto rounded-[6px] border border-hairline bg-surface-lowest">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline bg-surface-low">
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Olympiad
                  </th>
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Year
                  </th>
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Scope
                  </th>
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-[13.5px]">
                {pastOlympiads.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-3.5 font-medium text-ink">{row.title}</td>
                    <td className="font-mono-tabular px-4 py-3.5 text-ink-variant">
                      {row.dateLabel}
                    </td>
                    <td className="px-4 py-3.5 text-ink-variant">{row.participantsLabel}</td>
                    <td className="px-4 py-3.5 text-ink-variant">{row.highlight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
