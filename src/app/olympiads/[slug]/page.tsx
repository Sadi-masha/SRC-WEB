import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileDown, Phone } from "lucide-react";
import { OlympiadTabs } from "@/components/OlympiadTabs";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const olympiads = await liveClubData.getOlympiads();
  return olympiads.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const olympiad = await liveClubData.getOlympiadBySlug(slug);
  if (!olympiad) return { title: "Olympiad Not Found" };
  return {
    title: olympiad.title,
    description: olympiad.summary,
  };
}

export default async function OlympiadDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const olympiad = await liveClubData.getOlympiadBySlug(slug);
  if (!olympiad) notFound();

  const promoVideo = olympiad.documents.find((doc) => doc.kind === "promo_video")?.url;
  const documents = olympiad.documents.filter((doc) => doc.kind !== "promo_video");

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Link
          href="/olympiads"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-variant hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Olympiads</span>
        </Link>

        {/* Top header */}
        <div className="mt-6 grid gap-8 border-b border-hairline pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tabular inline-flex rounded-[4px] bg-copper-container px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-copper-ink">
              REGISTRATION OPEN · {olympiad.editionLabel}
            </span>
            <h1 className="mt-3 font-display text-[34px] leading-[1.12] font-semibold tracking-tight text-ink sm:text-[44px]">
              {olympiad.title}
            </h1>
            <p className="mt-1.5 text-[13.5px] font-medium text-copper">
              Organized by {olympiad.coOrganizer}
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-variant">
              {olympiad.summary}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-5">
              <div className="space-y-3 text-[13.5px]">
                <div className="flex justify-between gap-4 border-b border-hairline pb-2.5">
                  <span className="text-ink-muted">Event Date</span>
                  <span className="font-mono-tabular font-medium text-ink">
                    {olympiad.eventDateLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline pb-2.5">
                  <span className="text-ink-muted">Reg. Deadline</span>
                  <span className="font-mono-tabular font-medium text-copper">
                    {olympiad.deadlineLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline pb-2.5">
                  <span className="text-ink-muted">Venue</span>
                  <span className="font-medium text-ink">{olympiad.venue}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline pb-2.5">
                  <span className="text-ink-muted">Eligibility</span>
                  <span className="font-medium text-ink">{olympiad.eligibility}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted">Entry Fee</span>
                  <span className="font-mono-tabular font-semibold text-success">
                    {olympiad.feeLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Promotional video */}
        {promoVideo && (
          <section className="mt-10">
            <h2 className="font-display text-[24px] font-semibold text-ink">
              Promotional Video
            </h2>
            <div className="mt-4 overflow-hidden rounded-[6px] border border-hairline bg-surface-lowest">
              <video
                className="aspect-video w-full bg-black"
                controls
                playsInline
                preload="metadata"
                poster={olympiad.posterImage}
              >
                <source src={promoVideo} />
              </video>
            </div>
          </section>
        )}

        {/* Main 2-column content */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left column: Tracks, Rules/Syllabus, Prizes, Docs */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[24px] font-semibold text-ink">
              Competition Segments
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {olympiad.tracks.map((track) => (
                <div
                  key={track.code}
                  className="rounded-[6px] border border-hairline bg-surface-lowest p-5"
                >
                  <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                    {track.code}
                  </span>
                  <h3 className="mt-1.5 font-display text-[18px] font-semibold text-ink">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-variant">
                    {track.description}
                  </p>
                  <div className="font-mono-tabular mt-4 border-t border-hairline pt-2.5 text-[11px] uppercase text-ink-muted">
                    {track.teamFormat}
                  </div>
                </div>
              ))}
            </div>

            <h2 className="mt-12 font-display text-[24px] font-semibold text-ink">
              Rules, Syllabus &amp; Schedule
            </h2>
            <OlympiadTabs olympiad={olympiad} />

            {/* Downloadable PDFs */}
            <h2 className="mt-12 font-display text-[24px] font-semibold text-ink">
              Official Handbooks &amp; Syllabi
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {documents.map((doc) => (
                <a
                  key={doc.url}
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 rounded-[6px] border border-hairline bg-surface-lowest p-4 transition-colors hover:border-ink"
                >
                  <FileDown className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <div className="text-[14px] font-semibold text-ink">{doc.title}</div>
                    <div className="mt-0.5 text-[12.5px] text-ink-variant">
                      {doc.subtitle}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Prizes */}
            <h2 className="mt-12 font-display text-[24px] font-semibold text-ink">
              Awards &amp; Opportunities
            </h2>
            <div className="mt-4 rounded-[6px] border border-hairline bg-surface-low p-5">
              <ul className="space-y-2.5 text-[14px] leading-relaxed text-ink-variant">
                {olympiad.prizes.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span className="font-mono-tabular text-copper">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: 3 Official Google Form Portals + Contact */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-[6px] border border-hairline bg-surface-lowest p-6">
                <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                  OFFICIAL REGISTRATION PORTALS
                </span>
                <h2 className="mt-1.5 font-display text-[22px] font-semibold text-ink">
                  Register Online
                </h2>
                <p className="mt-1.5 border-b border-hairline pb-4 text-[13.5px] text-ink-variant">
                  Select the appropriate Google Form below. Registration closes on{" "}
                  <strong className="text-ink">{olympiad.deadlineLabel}</strong>.
                </p>

                <div className="mt-5 space-y-4">
                  {olympiad.registrationLinks.map((reg) => (
                    <div
                      key={reg.id}
                      className="rounded-[6px] border border-hairline bg-surface-low/60 p-4"
                    >
                      <div className="font-mono-tabular text-[10.5px] font-medium uppercase tracking-[0.12em] text-copper">
                        {reg.audience}
                      </div>
                      <h3 className="mt-1 font-display text-[16px] font-semibold text-ink">
                        {reg.label}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-ink-variant">
                        {reg.description}
                      </p>
                      <a
                        href={reg.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-4 py-2.5 text-[13px] font-medium transition-colors ${
                          reg.variant === "primary"
                            ? "bg-copper text-white hover:bg-[#8c311d]"
                            : "border border-hairline bg-surface-lowest text-ink hover:border-ink"
                        }`}
                      >
                        <span>Open Form</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[6px] border border-hairline bg-surface-low p-5">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  OLYMPIAD HELPDESK
                </span>
                <div className="mt-3 space-y-2 text-[13.5px] text-ink">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-copper" />
                    <span>WhatsApp: {olympiad.contactWhatsapp}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-copper" />
                    <span>Call: {olympiad.contactPhone}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
