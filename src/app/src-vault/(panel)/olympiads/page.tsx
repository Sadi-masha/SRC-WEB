"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Plus, Save, Trash2 } from "lucide-react";
import { ImageUploadField } from "@/components/vault/ImageUploadField";
import type { Olympiad } from "@/types/club";

function getPromoVideoUrl(documents: Olympiad["documents"]): string {
  return documents.find((doc) => doc.kind === "promo_video")?.url ?? "";
}

function withPromoVideo(
  documents: Olympiad["documents"],
  url: string
): Olympiad["documents"] {
  const rest = documents.filter((doc) => doc.kind !== "promo_video");
  const trimmed = url.trim();
  if (!trimmed) return rest;
  return [
    ...rest,
    {
      title: "Promotional Video",
      subtitle: "Olympiad promotional video",
      url: trimmed,
      kind: "promo_video" as const,
    },
  ];
}

function createBlankOlympiad(): Olympiad {
  return {
    id: "",
    slug: "",
    title: "",
    coOrganizer: "Sylhet Robotics Club",
    editionLabel: "EDITION 2027",
    status: "upcoming",
    eventDateISO: "2027-06-01T09:00:00+06:00",
    eventDateLabel: "TBA",
    deadlineLabel: "TBA",
    venue: "Online (Nationwide Bangladesh)",
    eligibility: "Class 1–12",
    feeLabel: "Free",
    posterImage: "/images/olympiad/stem-olympiad-2027.jpg",
    summary: "",
    tracks: [],
    registrationLinks: [
      {
        id: "reg-participant",
        label: "Participant Registration",
        audience: "Students",
        description: "Official registration form for participants.",
        url: "",
        variant: "primary",
      },
      {
        id: "reg-campus-ambassador",
        label: "Campus Ambassador",
        audience: "School & College Reps",
        description: "Represent this Olympiad at your campus.",
        url: "",
        variant: "secondary",
      },
      {
        id: "reg-club-ambassador",
        label: "Club / Organization Ambassador",
        audience: "Partner Clubs",
        description: "Partner club or organization ambassador form.",
        url: "",
        variant: "secondary",
      },
    ],
    documents: [],
    rules: [],
    prizes: [],
    syllabusGroups: [],
    schedule: [],
    contactPhone: "01897-797237",
    contactWhatsapp: "01711-388418",
  };
}

export default function VaultOlympiadsPage() {
  const [olympiads, setOlympiads] = useState<Olympiad[]>([]);
  const [selected, setSelected] = useState<Olympiad | null>(null);
  const [loading, setLoading] = useState(true);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    let active = true;
    fetch("/api/src-vault/olympiads")
      .then((r) => r.json())
      .then((json) => {
        if (!active) return;
        if (json.ok) {
          setOlympiads(json.olympiads);
          if (json.olympiads.length > 0) {
            setSelected(json.olympiads[0]);
            setIsNew(false);
          }
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function reloadList(selectId?: string) {
    const res = await fetch("/api/src-vault/olympiads");
    const json = await res.json();
    if (!json.ok) return;
    setOlympiads(json.olympiads);
    if (selectId) {
      const found = (json.olympiads as Olympiad[]).find((o) => o.id === selectId);
      setSelected(found ?? json.olympiads[0] ?? null);
    } else {
      setSelected(json.olympiads[0] ?? null);
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setStatusMsg(null);

    const res = await fetch("/api/src-vault/olympiads", {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      setStatusMsg({ type: "err", text: json.message || "Failed to save Olympiad." });
      return;
    }

    await reloadList(json.olympiad.id);
    setIsNew(false);
    setStatusMsg({
      type: "ok",
      text: isNew
        ? "New Olympiad created and published to Supabase."
        : "Olympiad changes saved and live on website.",
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this Olympiad permanently?")) return;
    const res = await fetch(`/api/src-vault/olympiads?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      setStatusMsg({ type: "err", text: json.message || "Failed to delete Olympiad." });
      return;
    }
    setIsNew(false);
    await reloadList();
    setStatusMsg({ type: "ok", text: "Olympiad deleted from Supabase." });
  }

  const promoVideo = selected ? getPromoVideoUrl(selected.documents) : "";

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-semibold tracking-tight text-ink">
            STEM Olympiads
          </h1>
          <p className="mt-1 text-[14px] text-ink-variant">
            Create new Olympiads, edit registration status, dates, fees, and Google Form links.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setIsNew(true);
              setSelected(createBlankOlympiad());
              setStatusMsg(null);
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-copper px-4 py-2 text-[13px] font-medium text-white hover:bg-[#8c311d]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add New Olympiad</span>
          </button>

          {!isNew && selected?.slug && (
            <Link
              href={`/olympiads/${selected.slug}`}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-[4px] border border-hairline bg-surface-lowest px-4 py-2 text-[13px] font-medium text-ink hover:border-ink"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Live Page</span>
            </Link>
          )}
        </div>
      </div>

      {/* Switcher pills for existing Olympiads */}
      {olympiads.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {olympiads.map((o) => {
            const active = !isNew && selected?.id === o.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setSelected(o);
                  setStatusMsg(null);
                }}
                className={`cursor-pointer rounded-[4px] border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-hairline bg-surface-lowest text-ink-variant hover:border-ink hover:text-ink"
                }`}
              >
                {o.title}
              </button>
            );
          })}
        </div>
      )}

      {statusMsg && (
        <div
          className={`mt-5 flex items-center gap-2 rounded-[6px] border px-4 py-2.5 text-[13px] ${
            statusMsg.type === "ok"
              ? "border-success/30 bg-success/10 text-success"
              : "border-error/30 bg-error/10 text-error"
          }`}
        >
          {statusMsg.type === "ok" && <CheckCircle2 className="h-4 w-4" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {loading ? (
        <p className="mt-6 text-[14px] text-ink-muted">Loading Olympiads...</p>
      ) : selected ? (
        <form
          onSubmit={handleSave}
          className="mt-6 space-y-5 rounded-[6px] border border-hairline bg-surface-lowest p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
            <div>
              <div className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-copper">
                {isNew ? "NEW OLYMPIAD DRAFT" : selected.editionLabel}
              </div>
              <h2 className="mt-0.5 font-display text-[22px] font-semibold text-ink">
                {isNew ? "Create New Olympiad" : selected.title}
              </h2>
            </div>

            <select
              value={selected.status}
              onChange={(e) =>
                setSelected({
                  ...selected,
                  status: e.target.value as Olympiad["status"],
                })
              }
              className="rounded-[4px] border border-hairline bg-surface-low px-3 py-2 text-[13px] font-medium text-ink"
            >
              <option value="registration_open">Registration Open</option>
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed / Closed</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[12px] font-medium text-ink">Title</label>
              <input
                required
                type="text"
                value={selected.title}
                onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                placeholder="e.g., Sylhet Junior Robotics Olympiad 2027"
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">
                Co-Organizer
              </label>
              <input
                type="text"
                value={selected.coOrganizer}
                onChange={(e) =>
                  setSelected({ ...selected, coOrganizer: e.target.value })
                }
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">
                Edition Label
              </label>
              <input
                type="text"
                value={selected.editionLabel}
                onChange={(e) =>
                  setSelected({ ...selected, editionLabel: e.target.value })
                }
                placeholder="e.g., ONLINE EDITION · 2027"
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Eligibility</label>
              <input
                type="text"
                value={selected.eligibility}
                onChange={(e) =>
                  setSelected({ ...selected, eligibility: e.target.value })
                }
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Event Date</label>
              <input
                type="text"
                value={selected.eventDateLabel}
                onChange={(e) =>
                  setSelected({ ...selected, eventDateLabel: e.target.value })
                }
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">
                Registration Deadline
              </label>
              <input
                type="text"
                value={selected.deadlineLabel}
                onChange={(e) =>
                  setSelected({ ...selected, deadlineLabel: e.target.value })
                }
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Venue</label>
              <input
                type="text"
                value={selected.venue}
                onChange={(e) => setSelected({ ...selected, venue: e.target.value })}
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium text-ink">Fee</label>
              <input
                type="text"
                value={selected.feeLabel}
                onChange={(e) => setSelected({ ...selected, feeLabel: e.target.value })}
                className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
              />
            </div>
          </div>

          <ImageUploadField
            label="Olympiad Poster Image"
            folder="events"
            value={selected.posterImage}
            onChange={(url) => setSelected({ ...selected, posterImage: url })}
          />

          <ImageUploadField
            label="Promotional Video"
            folder="promo"
            mediaType="video"
            value={promoVideo}
            onChange={(url) =>
              setSelected({
                ...selected,
                documents: withPromoVideo(selected.documents, url),
              })
            }
            placeholder="https://... or /promo/..."
          />

          <div>
            <label className="block text-[12px] font-medium text-ink">Summary</label>
            <textarea
              rows={3}
              value={selected.summary}
              onChange={(e) => setSelected({ ...selected, summary: e.target.value })}
              className="mt-1 w-full rounded-[4px] border border-hairline px-3.5 py-2 text-[13.5px]"
            />
          </div>

          <div className="border-t border-hairline pt-4">
            <h3 className="font-mono-tabular mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
              REGISTRATION FORM LINKS ({selected.registrationLinks.length})
            </h3>
            <div className="space-y-3">
              {selected.registrationLinks.map((reg, idx) => (
                <div
                  key={reg.id}
                  className="grid gap-2 rounded-[4px] border border-hairline bg-surface-low p-3 sm:grid-cols-12"
                >
                  <input
                    type="text"
                    value={reg.label}
                    onChange={(e) => {
                      const next = [...selected.registrationLinks];
                      next[idx] = { ...reg, label: e.target.value };
                      setSelected({ ...selected, registrationLinks: next });
                    }}
                    className="rounded-[4px] border border-hairline bg-surface-lowest px-2.5 py-1.5 text-[13px] font-medium sm:col-span-4"
                  />
                  <input
                    type="url"
                    value={reg.url}
                    placeholder="https://docs.google.com/forms/..."
                    onChange={(e) => {
                      const next = [...selected.registrationLinks];
                      next[idx] = { ...reg, url: e.target.value };
                      setSelected({ ...selected, registrationLinks: next });
                    }}
                    className="font-mono-tabular rounded-[4px] border border-hairline bg-surface-lowest px-2.5 py-1.5 text-[12px] sm:col-span-8"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-hairline pt-4">
            {!isNew && selected.id ? (
              <button
                type="button"
                onClick={() => handleDelete(selected.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-error hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete Olympiad</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setSelected(olympiads[0] ?? null);
                }}
                className="cursor-pointer text-[13px] font-medium text-ink-muted hover:text-ink"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-ink px-5 py-2 text-[13px] font-medium text-white disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              <span>
                {saving
                  ? "Saving..."
                  : isNew
                    ? "Create Olympiad"
                    : "Save Olympiad Changes"}
              </span>
            </button>
          </div>
        </form>
      ) : (
        <p className="mt-6 text-[14px] text-ink-muted">
          No Olympiads found yet. Click &ldquo;Add New Olympiad&rdquo; to create one.
        </p>
      )}
    </div>
  );
}
