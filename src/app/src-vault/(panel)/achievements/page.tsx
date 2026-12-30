"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { ImageUploadField } from "@/components/vault/ImageUploadField";
import type { Achievement } from "@/types/club";

const emptyAchievement = (): Partial<Achievement> => ({
  title: "",
  competitionName: "",
  scope: "International",
  location: "Bangladesh",
  dateLabel: "2026",
  year: 2026,
  outcome: "Gold Medal",
  outcomeTone: "gold",
  projectTitle: "",
  organizer: "",
  summary: "",
  imageUrl: "",
  featured: false,
});

export default function VaultAchievementsPage() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [editing, setEditing] = useState<Partial<Achievement> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/src-vault/achievements");
    const json = await res.json();
    if (json.ok) setItems(json.achievements);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/src-vault/achievements")
      .then((r) => r.json())
      .then((json) => {
        if (active && json.ok) setItems(json.achievements);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setNotice(null);

    const res = await fetch("/api/src-vault/achievements", {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      setNotice(json.message || "Failed to save achievement.");
      return;
    }

    await load();
    setEditing(null);
    setNotice(isNew ? "Achievement added to Supabase." : "Achievement updated.");
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this achievement permanently?")) return;
    const res = await fetch(`/api/src-vault/achievements?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await load();
      if (editing?.id === id) setEditing(null);
      setNotice("Achievement deleted.");
    }
  }

  const outcomeClass = (tone: string) => {
    if (tone === "gold") return "text-success font-semibold";
    if (tone === "silver") return "text-ink font-semibold";
    if (tone === "bronze") return "text-copper font-semibold";
    return "text-ink-variant font-medium";
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
            Achievements
          </h1>
          <p className="mt-1 text-[14px] text-ink-variant">
            Add, edit, or delete national and international awards and milestones.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsNew(true);
            setEditing(emptyAchievement());
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-copper px-4 py-2 text-[13px] font-medium text-white hover:bg-[#8c311d]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Achievement</span>
        </button>
      </div>

      {notice && (
        <div className="mt-4 rounded-[6px] border border-hairline bg-surface-low px-4 py-2.5 text-[13px] text-ink">
          {notice}
        </div>
      )}

      <div className="mt-7 overflow-x-auto rounded-[6px] border border-hairline bg-surface-lowest">
        <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-hairline bg-surface-low">
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Competition / Award
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Scope
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Location &amp; Date
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Outcome
              </th>
              <th className="font-mono-tabular px-4 py-3 text-right text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-surface-low/50">
                <td className="px-4 py-3 font-medium text-ink">
                  <div>{item.title}</div>
                  <div className="text-[12px] font-normal text-ink-muted">
                    {item.projectTitle}
                  </div>
                </td>
                <td
                  className={`font-mono-tabular px-4 py-3 text-[11.5px] uppercase ${
                    item.scope === "International" ? "text-copper" : "text-ink-variant"
                  }`}
                >
                  {item.scope}
                </td>
                <td className="px-4 py-3 text-ink-variant">
                  {item.location} · {item.dateLabel}
                </td>
                <td className={`font-mono-tabular px-4 py-3 text-[12.5px] ${outcomeClass(item.outcomeTone)}`}>
                  {item.outcome}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNew(false);
                      setEditing({ ...item });
                    }}
                    className="mr-3 cursor-pointer font-medium text-ink hover:text-copper"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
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

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[8px] border border-hairline bg-surface-lowest p-6"
          >
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="font-display text-[20px] font-semibold text-ink">
                {isNew ? "Add Achievement" : `Edit: ${editing.title}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer p-1 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="block text-[12px] font-medium text-ink">Short Title</label>
                <input
                  required
                  type="text"
                  value={editing.title ?? ""}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-ink">
                  Full Competition Name
                </label>
                <input
                  required
                  type="text"
                  value={editing.competitionName ?? ""}
                  onChange={(e) =>
                    setEditing({ ...editing, competitionName: e.target.value })
                  }
                  className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Scope</label>
                  <select
                    value={editing.scope ?? "International"}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        scope: e.target.value as "International" | "National",
                      })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  >
                    <option value="International">International</option>
                    <option value="National">National</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Outcome</label>
                  <input
                    required
                    type="text"
                    value={editing.outcome ?? ""}
                    onChange={(e) => setEditing({ ...editing, outcome: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Tone</label>
                  <select
                    value={editing.outcomeTone ?? "recognition"}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        outcomeTone: e.target.value as Achievement["outcomeTone"],
                      })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  >
                    <option value="gold">Gold</option>
                    <option value="silver">Silver</option>
                    <option value="bronze">Bronze</option>
                    <option value="finalist">Finalist</option>
                    <option value="recognition">Recognition</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Project</label>
                  <input
                    type="text"
                    value={editing.projectTitle ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, projectTitle: e.target.value })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Location</label>
                  <input
                    type="text"
                    value={editing.location ?? ""}
                    onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Date Label</label>
                  <input
                    type="text"
                    value={editing.dateLabel ?? ""}
                    onChange={(e) => setEditing({ ...editing, dateLabel: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-ink">
                  Organizer (optional)
                </label>
                <input
                  type="text"
                  value={editing.organizer ?? ""}
                  onChange={(e) => setEditing({ ...editing, organizer: e.target.value })}
                  className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                />
              </div>

              <ImageUploadField
                label="Award / Proof Image"
                folder="achievements"
                value={editing.imageUrl ?? ""}
                onChange={(url) => setEditing({ ...editing, imageUrl: url })}
              />

              <div>
                <label className="block text-[12px] font-medium text-ink">Summary</label>
                <textarea
                  rows={3}
                  value={editing.summary ?? ""}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                />
              </div>

              <label className="flex items-center gap-2 text-[13px] text-ink">
                <input
                  type="checkbox"
                  checked={Boolean(editing.featured)}
                  onChange={(e) =>
                    setEditing({ ...editing, featured: e.target.checked })
                  }
                  className="accent-[#A43C25]"
                />
                <span>Feature on Home page (Representing Bangladesh)</span>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
              {!isNew && editing.id ? (
                <button
                  type="button"
                  onClick={() => handleDelete(editing.id!)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-error hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="cursor-pointer rounded-[4px] border border-hairline px-4 py-2 text-[13px] font-medium text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="cursor-pointer rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Achievement"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
