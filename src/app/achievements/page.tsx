import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Medal, Trophy } from "lucide-react";
import { GsapReveal } from "@/components/GsapReveal";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "10+ national and international STEM awards, gold, silver, and bronze medals earned by Sylhet Robotics Club.",
};

export default async function AchievementsPage() {
  const [settings, achievements] = await Promise.all([
    liveClubData.getSiteSettings(),
    liveClubData.getAchievements(),
  ]);
  const international = achievements.filter((a) => a.scope === "International");
  const national = achievements.filter((a) => a.scope === "National");

  const outcomeClass = (tone: string) => {
    if (tone === "gold") return "text-success font-semibold";
    if (tone === "silver") return "text-ink font-semibold";
    if (tone === "bronze") return "text-copper font-semibold";
    return "text-ink-variant font-medium";
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
          COMPETITION RECORD · {settings.stats.awardsDisplay} TOTAL AWARDS · BANGLADESH
        </span>
        <h1 className="mt-3 font-display text-[36px] font-semibold tracking-tight text-ink sm:text-[44px]">
          Achievements &amp; Representation
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-variant">
          Every international stage where our teams carried the Bangladesh flag and national
          engineering finals where Sylhet Robotics Club builds competed—totaling{" "}
          {settings.stats.awardsDisplay} documented awards and recognitions.
        </p>

        {/* International Representation */}
        <section className="mt-12">
          <div className="flex items-center justify-between border-b border-hairline pb-3">
            <h2 className="font-display text-[24px] font-semibold text-ink">
              International Representation
            </h2>
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              GLOBAL MEDALISTS
            </span>
          </div>

          <GsapReveal className="mt-6 grid gap-5 md:grid-cols-3">
            {international.map((item) => (
              <div
                key={item.id}
                className="gsap-item flex flex-col rounded-[6px] border border-hairline bg-surface-lowest p-5"
              >
                {item.imageUrl && (
                  <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[6px] border border-hairline bg-surface-low">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                )}

                <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                  {item.scope} · {item.dateLabel}
                </span>
                <h3 className="mt-2 font-display text-[19px] font-semibold leading-snug text-ink">
                  {item.competitionName}
                </h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-variant">
                  {item.summary}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-hairline pt-3">
                  <span className="font-mono-tabular inline-flex rounded-[4px] bg-copper-container px-2.5 py-1 text-[11px] font-medium uppercase text-copper-ink">
                    {item.outcome}
                  </span>
                  {item.projectSlug && (
                    <Link
                      href={`/projects/${item.projectSlug}`}
                      className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-ink hover:text-copper"
                    >
                      {item.projectTitle} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </GsapReveal>
        </section>

        {/* National Competitions Table */}
        <section className="mt-16">
          <div className="flex items-center justify-between border-b border-hairline pb-3">
            <h2 className="font-display text-[24px] font-semibold text-ink">
              National Rounds &amp; Selections
            </h2>
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              BANGLADESH
            </span>
          </div>

          <div className="mt-6 overflow-x-auto rounded-[6px] border border-hairline bg-surface-lowest">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline bg-surface-low">
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Competition
                  </th>
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Location / Organizer
                  </th>
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Project
                  </th>
                  <th className="font-mono-tabular px-4 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Outcome
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-[13.5px]">
                {national.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-low/60">
                    <td className="px-4 py-3.5 font-medium text-ink">
                      {item.competitionName}
                    </td>
                    <td className="px-4 py-3.5 text-ink-variant">
                      {item.organizer ? `${item.location} (${item.organizer})` : item.location}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.projectSlug ? (
                        <Link
                          href={`/projects/${item.projectSlug}`}
                          className="text-ink underline decoration-hairline underline-offset-4 hover:text-copper"
                        >
                          {item.projectTitle}
                        </Link>
                      ) : (
                        item.projectTitle
                      )}
                    </td>
                    <td className={`font-mono-tabular px-4 py-3.5 text-[12.5px] ${outcomeClass(item.outcomeTone)}`}>
                      {item.outcome}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Highlights & Proof Cards */}
        <section className="mt-16">
          <h2 className="font-display text-[24px] font-semibold text-ink">
            Award Highlights &amp; Milestone Summary
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
              <Trophy className="h-4 w-4 text-copper" />
              <h3 className="mt-3 font-display text-[17px] font-semibold text-ink">
                Two International Gold Medals (2026)
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-variant">
                Gold at WICE 2026 (AI Military Rover) and Gold at BIICC 2026 competing against
                20 countries (MediLink AI).
              </p>
            </div>

            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
              <Medal className="h-4 w-4 text-copper" />
              <h3 className="mt-3 font-display text-[17px] font-semibold text-ink">
                National Round Podium Streak
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-variant">
                Silver medals in Egypt Int&apos;l Innovation National Round and BIICC National
                Round, plus Atlanta Int&apos;l STEM Olympiad recognition.
              </p>
            </div>

            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
              <Award className="h-4 w-4 text-copper" />
              <h3 className="mt-3 font-display text-[17px] font-semibold text-ink">
                10+ Documented Awards &amp; Counting
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-variant">
                Spanning hardware robotics, AI healthcare, edtech software, and multi-domain
                experimental prototypes—all built by unpaid student teams.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
