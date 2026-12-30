"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ClubEvent } from "@/types/club";

type EventTab = "all" | "upcoming" | "completed";

export function EventsExplorer({ events }: { events: ClubEvent[] }) {
  const [tab, setTab] = useState<EventTab>("all");

  const counts = useMemo(
    () => ({
      all: events.length,
      upcoming: events.filter((e) => e.status === "upcoming" || e.status === "running").length,
      completed: events.filter((e) => e.status === "completed").length,
    }),
    [events]
  );

  const visible = useMemo(() => {
    if (tab === "all") return events;
    if (tab === "upcoming") {
      return events.filter((e) => e.status === "upcoming" || e.status === "running");
    }
    return events.filter((e) => e.status === "completed");
  }, [events, tab]);

  const tabItems: Array<{ id: EventTab; label: string }> = [
    { id: "all", label: `All (${counts.all})` },
    { id: "upcoming", label: `Upcoming (${counts.upcoming})` },
    { id: "completed", label: `Completed (${counts.completed})` },
  ];

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-6 border-b border-hairline">
        {tabItems.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium transition-colors ${
                active
                  ? "border-ink text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 space-y-6">
        {visible.map((evt) => (
          <article
            key={evt.id}
            className="grid gap-6 rounded-[6px] border border-hairline bg-surface-lowest p-6 md:grid-cols-12"
          >
            <div className="md:col-span-5">
              <div className="grid gap-3">
                {evt.images.map((img, i) => (
                  <div
                    key={`${img}-${i}`}
                    className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-hairline bg-surface-low"
                  >
                    <Image
                      src={img}
                      alt={`${evt.title} photo ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 460px"
                      className={
                        img.includes("/olympiad/")
                          ? "object-contain p-2"
                          : "object-cover"
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-medium uppercase tracking-[0.12em] text-copper">
                    <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                    {evt.status} · {evt.dateLabel}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-[22px] font-semibold leading-snug text-ink sm:text-[24px]">
                  {evt.title}
                </h2>

                {evt.collaborators && (
                  <p className="mt-1.5 text-[13px] font-medium text-ink">
                    {evt.collaborators}
                  </p>
                )}

                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-variant">
                  {evt.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.11em] text-ink-muted">
                  LOCATION: {evt.location}
                </span>
                {evt.slug === "stem-olympiad-2027-orientation" && (
                  <Link
                    href="/olympiads/stem-olympiad-2027"
                    className="rounded-[4px] bg-copper px-3.5 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#8c311d]"
                  >
                    Open Olympiad Page
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
