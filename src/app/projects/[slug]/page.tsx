import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const projects = await liveClubData.getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await liveClubData.getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await liveClubData.getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-variant hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        {/* Header + Specs card */}
        <div className="mt-6 grid gap-8 border-b border-hairline pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-copper">
              {project.mainDepartment} Department · {project.subDepartment} · {project.year}
            </span>
            <h1 className="mt-3 font-display text-[34px] leading-[1.12] font-semibold tracking-tight text-ink sm:text-[44px]">
              {project.title}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-variant">
              {project.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 rounded-[6px] border border-hairline bg-surface-lowest p-5">
              {project.specs.map((spec) => (
                <div key={spec.label}>
                  <div className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {spec.label}
                  </div>
                  <div className="mt-1 font-display text-[15px] font-semibold text-ink">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Field & Lab Photos */}
        <section className="mt-10">
          <h2 className="font-display text-[22px] font-semibold text-ink">
            Project &amp; Competition Photos
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {project.galleryImages.map((img, i) => (
              <div
                key={`${img}-${i}`}
                className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-hairline bg-surface-lowest"
              >
                <Image
                  src={img}
                  alt={`${project.title} photo ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Overview + Team */}
        <section className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[24px] font-semibold text-ink">
              Engineering Overview
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-variant">
              {project.overview}
            </p>

            <h3 className="mt-8 font-display text-[17px] font-semibold text-ink">
              Technology Stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tabular rounded-[4px] border border-hairline bg-surface-lowest px-3 py-1.5 text-[12px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="mt-8 font-display text-[17px] font-semibold text-ink">
              Competition Results
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.competitionResults.map((res) => (
                <li
                  key={res}
                  className="flex items-start gap-2.5 text-[14px] text-ink-variant"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[6px] border border-hairline bg-surface-lowest p-6">
              <h3 className="font-display text-[18px] font-semibold text-ink">
                Project Team
              </h3>
              <div className="mt-4 divide-y divide-hairline">
                {project.teamRoles.map((tr) => (
                  <div
                    key={tr.name}
                    className="flex items-center justify-between gap-4 py-3 text-[13.5px]"
                  >
                    <span className="font-medium text-ink">{tr.name}</span>
                    <span className="font-mono-tabular text-[12px] text-ink-muted">
                      {tr.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
