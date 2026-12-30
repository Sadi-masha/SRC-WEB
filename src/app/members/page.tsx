import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MembersDirectory } from "@/components/MembersDirectory";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Members",
  description:
    "Full member directory of Sylhet Robotics Club across Hardware and Software departments, with roles, teams, photos, and social links.",
};

export default async function MembersPage() {
  const [settings, members] = await Promise.all([
    liveClubData.getSiteSettings(),
    liveClubData.getTeamMembers(),
  ]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
              PEOPLE · {members.length} PROFILES · BATCH {settings.foundingYear}
            </span>
            <h1 className="mt-3 font-display text-[36px] font-semibold tracking-tight text-ink sm:text-[44px]">
              Club Members
            </h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-variant">
              Executive leadership, advisors, mentors, and active student builders across
              our Hardware and Software departments.
            </p>
          </div>

          <Link
            href="/join"
            className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-ink px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#2f3133]"
          >
            <span>Join the Club</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <MembersDirectory members={members} />
      </div>
    </div>
  );
}
