"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MainDepartment, Project } from "@/types/club";

const categories: Array<"All" | MainDepartment> = ["All", "Hardware", "Software"];

export function ProjectsCatalog({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<"All" | MainDepartment>("All");

  const filtered = useMemo(() => {
    if (selected === "All") return projects;
    return projects.filter((p) => p.mainDepartment === selected);
  }, [projects, selected]);

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2 border-b border-hairline pb-5">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`cursor-pointer rounded-[4px] border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-hairline bg-surface-lowest text-ink-variant hover:border-ink hover:text-ink"
              }`}
            >
              {cat === "All" ? "All Departments" : `${cat} Department`}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            className="group flex flex-col rounded-[6px] border border-hairline bg-surface-lowest p-5 transition-colors hover:border-ink"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                  {project.mainDepartment} · {project.subDepartment}
                </span>
                <h2 className="mt-1 font-display text-[20px] font-semibold text-ink">
                  {project.title}
                </h2>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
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

            <p className="mt-4 flex-1 text-[14px] leading-relaxed text-ink-variant">
              {project.shortDescription}
            </p>

            <div className="font-mono-tabular mt-4 border-t border-hairline pt-3 text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {project.highlightTag}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
