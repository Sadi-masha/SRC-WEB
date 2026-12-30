"use client";

import { useState } from "react";
import type { Olympiad } from "@/types/club";

type TabId = "rules" | "syllabus" | "schedule";

export function OlympiadTabs({ olympiad }: { olympiad: Olympiad }) {
  const [tab, setTab] = useState<TabId>("rules");

  const tabs: Array<{ id: TabId; label: string }> = [
    { id: "rules", label: "Rules & Eligibility" },
    { id: "syllabus", label: "STEM Quiz Syllabus" },
    { id: "schedule", label: "Schedule & Dates" },
  ];

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-6 border-b border-hairline">
        {tabs.map((item) => {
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

      <div className="mt-5 rounded-[6px] border border-hairline bg-surface-lowest p-5 sm:p-6">
        {tab === "rules" && (
          <ul className="space-y-3 text-[14px] leading-relaxed text-ink-variant">
            {olympiad.rules.map((rule) => (
              <li key={rule} className="flex gap-2.5">
                <span className="font-mono-tabular text-copper">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        )}

        {tab === "syllabus" && (
          <div className="space-y-6">
            {olympiad.syllabusGroups.map((group) => (
              <div key={group.group}>
                <h4 className="font-mono-tabular text-[12px] font-medium uppercase tracking-[0.12em] text-copper">
                  {group.group}
                </h4>
                <div className="mt-2.5 divide-y divide-hairline rounded-[4px] border border-hairline">
                  {group.subjects.map((sub) => (
                    <div
                      key={sub.subject}
                      className="grid gap-1 px-3.5 py-2.5 text-[13px] sm:grid-cols-12 sm:gap-4"
                    >
                      <span className="font-medium text-ink sm:col-span-4">
                        {sub.subject}
                      </span>
                      <span className="text-ink-variant sm:col-span-8">
                        {sub.topics}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "schedule" && (
          <div className="divide-y divide-hairline">
            {olympiad.schedule.map((item) => (
              <div
                key={item.milestone}
                className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
              >
                <span className="font-mono-tabular text-[12px] font-medium uppercase tracking-[0.08em] text-copper">
                  {item.timeOrDate}
                </span>
                <span className="text-[14px] text-ink">{item.milestone}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
