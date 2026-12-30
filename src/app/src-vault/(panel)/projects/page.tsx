"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { ImageUploadField } from "@/components/vault/ImageUploadField";
import type { MainDepartment, Project } from "@/types/club";

const emptyProject = (): Partial<Project> => ({
  title: "",
  mainDepartment: "Hardware",
  subDepartment: "",
  year: 2026,
  shortDescription: "",
  overview: "",
  coverImage: "/images/hero-lab.jpg",
  techStack: [],
  highlightTag: "",
  featured: true,
  status: "published",
});

export default function VaultProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Partial<Project> | null>(null);
  const [techInput, setTechInput] = useState("");
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const loadProjects = async () => {
    const res = await fetch("/api/src-vault/projects");
    const json = await res.json();
    if (json.ok) {
      setProjects(json.projects);
      if (!selected && json.projects.length > 0) {
        const first = json.projects[0];
        setSelected(first);
        setTechInput((first.techStack ?? []).join(", "));
        setIsNew(false);
      }
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/src-vault/projects")
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json.ok) return;
        setProjects(json.projects);
        if (json.projects.length > 0) {
          const first = json.projects[0];
          setSelected(first);
          setTechInput((first.techStack ?? []).join(", "));
          setIsNew(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setNotice(null);

    const payload = {
      ...selected,
      techStack: techInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const res = await fetch("/api/src-vault/projects", {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      setNotice(json.message || "Failed to save project.");
      return;
    }

    await loadProjects();
    setSelected(json.project);
    setIsNew(false);
    setNotice("Project saved to Supabase.");
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    const res = await fetch(`/api/src-vault/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setSelected(null);
      await loadProjects();
      setNotice("Project deleted.");
    }
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
            Projects
          </h1>
          <p className="mt-1 text-[14px] text-ink-variant">
            Add, edit, or delete club projects, photos, tech stack, and result tags.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsNew(true);
            setSelected(emptyProject());
            setTechInput("");
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-copper px-4 py-2 text-[13px] font-medium text-white hover:bg-[#8c311d]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {notice && (
        <div className="mt-4 rounded-[6px] border border-hairline bg-surface-low px-4 py-2.5 text-[13px] text-ink">
          {notice}
        </div>
      )}

      <div className="mt-7 grid gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-[6px] border border-hairline bg-surface-lowest lg:col-span-7">
          <table className="w-full min-w-[460px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-hairline bg-surface-low">
                <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Project
                </th>
                <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Department
                </th>
                <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Featured
                </th>
                <th className="font-mono-tabular px-4 py-3 text-right text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-surface-low/50">
                  <td className="px-4 py-3 font-medium text-ink">{p.title}</td>
                  <td className="font-mono-tabular px-4 py-3 text-[11.5px] uppercase text-copper">
                    {p.mainDepartment}
                  </td>
                  <td className="font-mono-tabular px-4 py-3 text-[11.5px] text-success">
                    {p.featured ? "YES" : "NO"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNew(false);
                        setSelected(p);
                        setTechInput((p.techStack ?? []).join(", "));
                      }}
                      className="mr-3 cursor-pointer font-medium text-ink hover:text-copper"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      className="cursor-pointer text-error hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Side Editor */}
        <div className="lg:col-span-5">
          {selected && (
            <form
              onSubmit={handleSave}
              className="rounded-[6px] border border-hairline bg-surface-lowest p-5"
            >
              <h2 className="border-b border-hairline pb-3 font-display text-[18px] font-semibold text-ink">
                {isNew ? "New Project" : `Edit: ${selected.title}`}
              </h2>

              <div className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Project Title</label>
                  <input
                    required
                    type="text"
                    value={selected.title ?? ""}
                    onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-medium text-ink">Department</label>
                    <select
                      value={selected.mainDepartment ?? "Hardware"}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          mainDepartment: e.target.value as MainDepartment,
                        })
                      }
                      className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                    >
                      <option value="Hardware">Hardware</option>
                      <option value="Software">Software</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-ink">Result Tag</label>
                    <input
                      type="text"
                      value={selected.highlightTag ?? ""}
                      onChange={(e) =>
                        setSelected({ ...selected, highlightTag: e.target.value })
                      }
                      className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-ink">Sub-Teams</label>
                  <input
                    type="text"
                    value={selected.subDepartment ?? ""}
                    onChange={(e) =>
                      setSelected({ ...selected, subDepartment: e.target.value })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>

                <ImageUploadField
                  label="Cover Photo"
                  folder="projects"
                  value={selected.coverImage ?? ""}
                  onChange={(url) => setSelected({ ...selected, coverImage: url })}
                />

                <div>
                  <label className="block text-[12px] font-medium text-ink">
                    Tech Stack (comma separated)
                  </label>
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-ink">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={selected.shortDescription ?? ""}
                    onChange={(e) =>
                      setSelected({ ...selected, shortDescription: e.target.value })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-ink">Overview</label>
                  <textarea
                    rows={3}
                    value={selected.overview ?? ""}
                    onChange={(e) => setSelected({ ...selected, overview: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>

                <label className="flex items-center gap-2 text-[13px] text-ink">
                  <input
                    type="checkbox"
                    checked={Boolean(selected.featured)}
                    onChange={(e) =>
                      setSelected({ ...selected, featured: e.target.checked })
                    }
                    className="accent-[#A43C25]"
                  />
                  <span>Show in Home Featured Projects</span>
                </label>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="cursor-pointer rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save Project"}
                  </button>
                  {!isNew && selected.id && (
                    <button
                      type="button"
                      onClick={() => handleDelete(selected.id!)}
                      className="cursor-pointer text-[13px] font-medium text-error hover:underline"
                    >
                      Delete Project
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
