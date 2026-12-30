"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { ImageUploadField } from "@/components/vault/ImageUploadField";
import type { ClubEvent } from "@/types/club";

const emptyEvent = (): Partial<ClubEvent> => ({
  title: "",
  eventType: "Seminar",
  status: "upcoming",
  dateLabel: "2027",
  location: "Sylhet, Bangladesh",
  collaborators: "",
  topicTag: "",
  summary: "",
  images: [],
  featured: true,
});

export default function VaultEventsPage() {
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [filter, setFilter] = useState<"all" | "running" | "upcoming" | "completed">("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Partial<ClubEvent> | null>(null);
  const [primaryImage, setPrimaryImage] = useState("");
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/src-vault/events");
    const json = await res.json();
    if (json.ok) setEvents(json.events);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/src-vault/events")
      .then((r) => r.json())
      .then((json) => {
        if (active && json.ok) setEvents(json.events);
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = events.filter((ev) => {
    const statusOk = filter === "all" || ev.status === filter;
    const q = query.trim().toLowerCase();
    const textOk =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.location.toLowerCase().includes(q);
    return statusOk && textOk;
  });

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setNotice(null);

    const existingExtras = (editing.images ?? []).slice(1);
    const images = primaryImage.trim()
      ? [primaryImage.trim(), ...existingExtras]
      : editing.images ?? [];

    const res = await fetch("/api/src-vault/events", {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...editing, images }),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      setNotice(json.message || "Failed to save event.");
      return;
    }

    await load();
    setEditing(null);
    setNotice(isNew ? "Event added to Supabase." : "Event updated.");
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this event?")) return;
    const res = await fetch(`/api/src-vault/events?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await load();
      if (editing?.id === id) setEditing(null);
      setNotice("Event deleted.");
    }
  }

  const badgeTone = (status: string) => {
    if (status === "running") return "border-success text-success";
    if (status === "upcoming") return "border-copper text-copper";
    return "border-hairline text-ink-muted";
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
            Events
          </h1>
          <p className="mt-1 text-[14px] text-ink-variant">
            Manage club seminars, ceremonies, and workshops (separate from Olympiads).
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsNew(true);
            setEditing(emptyEvent());
            setPrimaryImage("");
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2f3133]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Event</span>
        </button>
      </div>

      {notice && (
        <div className="mt-4 rounded-[6px] border border-hairline bg-surface-low px-4 py-2.5 text-[13px] text-ink">
          {notice}
        </div>
      )}

      <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5 rounded-[6px] border border-hairline bg-surface-lowest p-1">
          {(["all", "running", "upcoming", "completed"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`cursor-pointer rounded-[4px] px-3 py-1 text-[12px] font-medium capitalize ${
                filter === s ? "bg-ink text-white" : "text-ink-variant hover:text-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search events or venues..."
          className="w-full rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-1.5 text-[13px] sm:w-64"
        />
      </div>

      <div className="mt-4 overflow-x-auto rounded-[6px] border border-hairline bg-surface-lowest">
        <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-hairline bg-surface-low">
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Event &amp; Topic
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Date
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Location
              </th>
              <th className="font-mono-tabular px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Status
              </th>
              <th className="font-mono-tabular px-4 py-3 text-right text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {visible.map((ev) => (
              <tr key={ev.id} className="hover:bg-surface-low/50">
                <td className="px-4 py-3">
                  <div className="font-medium text-ink">{ev.title}</div>
                  <div className="font-mono-tabular text-[10.5px] uppercase text-ink-muted">
                    {ev.eventType}
                  </div>
                </td>
                <td className="font-mono-tabular px-4 py-3 text-[12px] text-ink-variant">
                  {ev.dateLabel}
                </td>
                <td className="px-4 py-3 text-ink-variant">{ev.location}</td>
                <td className="px-4 py-3">
                  <span
                    className={`font-mono-tabular inline-flex rounded-[4px] border px-2 py-0.5 text-[10.5px] font-medium uppercase ${badgeTone(
                      ev.status
                    )}`}
                  >
                    {ev.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNew(false);
                      setEditing({ ...ev });
                      setPrimaryImage(ev.images?.[0] ?? "");
                    }}
                    className="mr-3 cursor-pointer font-medium text-ink hover:text-copper"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(ev.id)}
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
                {isNew ? "Add Event" : `Edit: ${editing.title}`}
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
                <label className="block text-[12px] font-medium text-ink">Title</label>
                <input
                  required
                  type="text"
                  value={editing.title ?? ""}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13.5px]"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Type</label>
                  <select
                    value={editing.eventType ?? "Seminar"}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        eventType: e.target.value as ClubEvent["eventType"],
                      })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  >
                    <option value="Seminar">Seminar</option>
                    <option value="Ceremony">Ceremony</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Build Sprint">Build Sprint</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Status</label>
                  <select
                    value={editing.status ?? "upcoming"}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value as ClubEvent["status"],
                      })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  >
                    <option value="running">Running</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">Date Label</label>
                  <input
                    required
                    type="text"
                    value={editing.dateLabel ?? ""}
                    onChange={(e) => setEditing({ ...editing, dateLabel: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-[12px] font-medium text-ink">Location</label>
                  <input
                    required
                    type="text"
                    value={editing.location ?? ""}
                    onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-ink">
                    Collaborators
                  </label>
                  <input
                    type="text"
                    value={editing.collaborators ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, collaborators: e.target.value })
                    }
                    className="mt-1 w-full rounded-[4px] border border-hairline px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Primary Event Photo"
                folder="events"
                value={primaryImage}
                onChange={setPrimaryImage}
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
                <span>Feature on Home page</span>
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
                  {saving ? "Saving..." : "Save Event"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
