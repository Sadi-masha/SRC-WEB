import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EventsExplorer } from "@/components/EventsExplorer";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events & Seminars",
  description:
    "Outreach seminars, award ceremonies, and technical orientations hosted by Sylhet Robotics Club.",
};

export default async function EventsPage() {
  const events = await liveClubData.getEvents();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
              CLUB SEMINARS, CEREMONIES &amp; ACTIVITIES
            </span>
            <h1 className="mt-3 font-display text-[36px] font-semibold tracking-tight text-ink sm:text-[44px]">
              Club Events
            </h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-variant">
              Student outreach seminars, award prize-giving ceremonies, and technical sessions
              —separate from our nationwide Olympiads.
            </p>
          </div>

          <Link
            href="/olympiads"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:text-copper"
          >
            <span>Looking for Olympiads?</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <EventsExplorer events={events} />
      </div>
    </div>
  );
}
