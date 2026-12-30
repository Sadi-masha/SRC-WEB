import type { Metadata } from "next";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Robotics, IoT, healthcare AI, and educational software projects engineered by Sylhet Robotics Club.",
};

export default async function ProjectsPage() {
  const projects = await liveClubData.getProjects();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
          ENGINEERING ARCHIVE · {projects.length} PROJECTS
        </span>
        <h1 className="mt-3 font-display text-[36px] font-semibold tracking-tight text-ink sm:text-[44px]">
          Club Projects
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-variant">
          Hardware prototypes, embedded IoT rovers, bilingual healthcare AI, and edtech platforms
          built by Sylhet Robotics Club teams.
        </p>

        <ProjectsCatalog projects={projects} />
      </div>
    </div>
  );
}
