"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

interface StatItem {
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
}

export function StatsStrip({ items }: { items: StatItem[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion() || !ref.current) return;

      const valueEls = ref.current.querySelectorAll<HTMLElement>("[data-target]");
      valueEls.forEach((el) => {
        const target = Number(el.dataset.target ?? "0");
        const suffix = el.dataset.suffix ?? "";
        const pad = el.dataset.pad === "true";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(counter.val);
            const text = pad ? String(rounded).padStart(2, "0") : String(rounded);
            el.textContent = `${text}${suffix}`;
          },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="border-y border-hairline bg-surface-low/65">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-hairline px-4 sm:grid-cols-5 sm:divide-x sm:divide-y-0 sm:px-8">
        {items.map((item) => (
          <div key={item.label} className="py-6 sm:px-5 sm:first:pl-0 sm:last:pr-0">
            <div
              data-target={item.numericTarget}
              data-suffix={item.suffix ?? ""}
              data-pad={item.value.startsWith("0") ? "true" : "false"}
              className="font-mono-tabular text-[32px] font-semibold tracking-tight text-ink sm:text-[38px]"
            >
              {item.value}
            </div>
            <div className="font-mono-tabular mt-1 text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
