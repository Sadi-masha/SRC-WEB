import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { JoinForm } from "@/components/JoinForm";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Join Us",
  description:
    "Membership requirements and application form for Sylhet Robotics Club across Hardware and Software departments (19 sub-teams).",
};

const requirements = [
  {
    code: "01 | ACHIEVEMENT",
    lead: "Applicants should have at least ONE relevant achievement in any of these areas:",
    items: [
      "Robotics or STEM competitions / Olympiads",
      "Programming or coding contests",
      "Science fairs, innovation exhibitions, or project showcases",
      "A completed robotics, electronics, or technology project",
      "Recognition, awards, or certificates in a relevant field",
    ],
  },
  {
    code: "02 | TECHNICAL SKILLS",
    lead: "Applicants should have a foundation in at least ONE area:",
    items: [
      "Programming: Python, C, C++, Arduino, or similar",
      "Robotics: robot building, automation, and control",
      "Electronics: circuits, sensors, microcontrollers, and wiring",
      "Design: graphic design, CAD / 3D modelling, or presentation design",
    ],
  },
  {
    code: "03 | COMMUNICATION & SOFT SKILLS",
    lead: "Expected interpersonal & collaboration qualities:",
    items: [
      "Clear communication and confidence in sharing ideas",
      "Teamwork, cooperation, and respect for others",
      "Problem-solving and critical thinking",
      "Creativity, curiosity, and willingness to learn",
      "Responsibility, discipline, and commitment",
      "Basic presentation skills and a positive attitude",
    ],
  },
  {
    code: "04 | MEMBER COMMITMENT",
    lead: "Members are expected to:",
    items: [
      "Participate actively in club activities and team projects",
      "Be open to learning new tools and technologies",
      "Share knowledge and support fellow members",
      "Represent Sylhet Robotics Club respectfully",
      "Contribute honestly and consistently to team goals",
    ],
  },
];

export default async function JoinPage() {
  const settings = await liveClubData.getSiteSettings();

  const benefits = [
    {
      title: "Zero Fees",
      detail: "No admission fee, no monthly dues, no paid membership tiers.",
    },
    {
      title: "Office & Lab Access",
      detail: `Collaborate with project teams at our office in ${settings.address}.`,
    },
    {
      title: "Hardware & Software Teams",
      detail: "Join one of 19 specialized sub-teams across Hardware (9 teams) and Software (10 teams).",
    },
    {
      title: "Competition Representation",
      detail: "Build and represent Sylhet & Bangladesh at national and international STEM competitions.",
    },
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        {/* Top intro + Form */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
              MEMBERSHIP REQUIREMENTS · OPEN NATIONWIDE
            </span>
            <h1 className="mt-3 font-display text-[36px] leading-[1.12] font-semibold tracking-tight text-ink sm:text-[44px]">
              Join {settings.clubName}
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-variant">
              <strong className="font-semibold text-ink">Who can apply?</strong> Students who
              are genuinely interested in robotics, programming, engineering, and
              innovation—and are ready to learn, collaborate, and contribute to the club.
            </p>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-variant">
              Membership is 100% unpaid and independent. Before applying, please review the{" "}
              <strong className="font-semibold text-ink">
                4 mandatory eligibility criteria
              </strong>{" "}
              below.
            </p>

            {/* 4 Required Pillars */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {requirements.map((req) => (
                <div
                  key={req.code}
                  className="rounded-[6px] border border-hairline bg-surface-lowest p-4"
                >
                  <div className="font-mono-tabular border-b border-hairline pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-copper">
                    {req.code}
                  </div>
                  <p className="mt-2.5 text-[12.5px] font-medium text-ink">
                    {req.lead}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-[12.5px] leading-snug text-ink-variant">
                    {req.items.map((item) => (
                      <li key={item} className="flex gap-1.5">
                        <span className="font-mono-tabular text-copper">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Important Note */}
            <div className="mt-4 flex items-start gap-2.5 rounded-[6px] border border-hairline bg-surface-low p-4 text-[13px] leading-relaxed text-ink-variant">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
              <p>
                <strong className="font-semibold text-ink">Important:</strong> Applicants do
                not need to be experts in every field. A strong achievement in a relevant
                area, basic skills in at least one technical domain, and a genuine willingness
                to grow as a team member are key.
              </p>
            </div>

            {/* Benefits */}
            <div className="mt-6 rounded-[6px] border border-hairline bg-surface-lowest p-5">
              <h2 className="font-display text-[16px] font-semibold text-ink">
                Member Facilities &amp; Benefits
              </h2>
              <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-ink-variant">
                {benefits.map((b) => (
                  <li key={b.title} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <span>
                      <strong className="font-semibold text-ink">{b.title}:</strong>{" "}
                      {b.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <JoinForm />
          </div>
        </div>
      </div>
    </div>
  );
}
