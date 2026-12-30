import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sylhet Robotics Club in Temuki, SUST, Sylhet for enquiries, Olympiad collaborations, and seminars.",
};

export default async function ContactPage() {
  const settings = await liveClubData.getSiteSettings();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
          REACH OUT · SYLHET, BANGLADESH
        </span>
        <h1 className="mt-3 font-display text-[36px] font-semibold tracking-tight text-ink sm:text-[44px]">
          Contact &amp; Collaborations
        </h1>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-variant">
          Reach our team for general enquiries, school Olympiad collaborations, or STEM
          outreach seminars.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-[6px] border border-hairline bg-surface-low p-6">
              <h2 className="font-display text-[18px] font-semibold text-ink">
                Direct Channels
              </h2>

              <div className="mt-4 space-y-4 text-[13.5px]">
                <div>
                  <div className="font-mono-tabular text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                    EMAIL
                  </div>
                  <a
                    href={`mailto:${settings.email}`}
                    className="font-mono-tabular mt-0.5 block text-ink hover:text-copper"
                  >
                    {settings.email}
                  </a>
                </div>

                <div>
                  <div className="font-mono-tabular text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                    PHONE &amp; WHATSAPP
                  </div>
                  <div className="font-mono-tabular mt-0.5 flex flex-wrap gap-x-3 gap-y-1 text-ink">
                    <span className="whitespace-nowrap">Call: {settings.phone}</span>
                    <span className="whitespace-nowrap">WhatsApp: {settings.whatsapp}</span>
                  </div>
                </div>

                <div>
                  <div className="font-mono-tabular text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                    OFFICE LOCATION
                  </div>
                  <div className="mt-0.5 text-ink">
                    {settings.address}, {settings.country}
                  </div>
                </div>

                <div>
                  <div className="font-mono-tabular text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                    SOCIALS
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <a
                      href={settings.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-ink underline decoration-hairline underline-offset-4 hover:text-copper"
                    >
                      Facebook
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={settings.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-ink underline decoration-hairline underline-offset-4 hover:text-copper"
                    >
                      Instagram (@sylhetroboticsclub)
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-6">
              <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                SCHOOL &amp; CLUB OUTREACH
              </span>
              <h3 className="mt-1.5 font-display text-[17px] font-semibold text-ink">
                Host a STEM Seminar or Olympiad Desk
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-variant">
                We collaborate with schools, colleges, and youth science organizations across
                Sylhet and Bangladesh to organize free STEM seminars and nationwide online
                Olympiads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
