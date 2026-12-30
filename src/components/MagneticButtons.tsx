"use client";

import { useEffect } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const MAGNETIC_SELECTOR = [
  'button:not([disabled]):not([data-no-magnetic])',
  'a[data-magnetic]',
  'a[class*="rounded-[4px]"]:not([data-no-magnetic])',
].join(",");

/**
 * Global GSAP magnetic button enhancer using `gsap.quickTo()` for smooth
 * compositor-only motion on desktop pointers. Automatically skips touch
 * devices and respects `prefers-reduced-motion`.
 */
export function MagneticButtons() {
  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    type MagneticEntry = {
      xTo: gsap.QuickToFunc;
      yTo: gsap.QuickToFunc;
      maxX: number;
      maxY: number;
    };

    const entries = new WeakMap<HTMLElement, MagneticEntry>();
    let activeEl: HTMLElement | null = null;

    const getEntry = (el: HTMLElement): MagneticEntry => {
      const existing = entries.get(el);
      if (existing) return existing;

      const rect = el.getBoundingClientRect();
      // Keep wide/full-width buttons subtle so they stay anchored in forms
      const isWide = rect.width > 240;
      const entry: MagneticEntry = {
        xTo: gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" }),
        yTo: gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" }),
        maxX: isWide ? 6 : 10,
        maxY: isWide ? 4 : 7,
      };
      entries.set(el, entry);
      return entry;
    };

    const release = (el: HTMLElement | null) => {
      if (!el) return;
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
        overwrite: "auto",
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>(MAGNETIC_SELECTOR) ?? null;

      if (activeEl && activeEl !== el) {
        release(activeEl);
        activeEl = null;
      }

      if (!el || el.closest("[data-no-magnetic-zone]")) return;
      if (el.getAttribute("aria-disabled") === "true") return;

      activeEl = el;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      const entry = getEntry(el);
      entry.xTo(Math.max(-1, Math.min(1, relX)) * entry.maxX);
      entry.yTo(Math.max(-1, Math.min(1, relY)) * entry.maxY);
    };

    const onPointerLeaveWindow = () => {
      release(activeEl);
      activeEl = null;
    };

    const onPointerDown = () => {
      if (!activeEl) return;
      gsap.to(activeEl, {
        scale: 0.97,
        duration: 0.12,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onPointerUp = () => {
      if (!activeEl) return;
      gsap.to(activeEl, {
        scale: 1,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeaveWindow);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeaveWindow);
      if (activeEl) {
        gsap.set(activeEl, { x: 0, y: 0, scale: 1 });
      }
    };
  }, []);

  return null;
}
