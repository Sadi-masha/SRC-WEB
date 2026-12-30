"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const PRELOADER_STORAGE_KEY = "src_preloader_seen";

function hasSeenPreloader(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markPreloaderSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
    document.documentElement.classList.add("preloader-skip");
  } catch {
    // Ignore storage errors in restricted WebViews
  }
}

export function Preloader() {
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  const finishPreloader = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    markPreloaderSeen();
    tlRef.current?.kill();
    tlRef.current = null;
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
    setDone(true);
  };

  useEffect(() => {
    if (done) return;

    // Already shown earlier in this session — never replay on refresh or returning Home
    if (hasSeenPreloader()) {
      finishPreloader();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Hard failsafe timer for real mobile phones (Low Power Mode / throttled rAF / slow WebView)
    const fallbackId = window.setTimeout(() => {
      if (pctRef.current) pctRef.current.textContent = "100%";
      finishPreloader();
    }, 2700);

    return () => {
      window.clearTimeout(fallbackId);
      document.body.style.overflow = prevOverflow;
    };
  }, [done]);

  useGSAP(
    () => {
      ensureGsapRegistered();

      if (hasSeenPreloader() || prefersReducedMotion()) {
        finishPreloader();
        return;
      }

      const root = rootRef.current;
      const logo = logoWrapRef.current;
      const ring = ringRef.current;
      const textItems = textRef.current ? Array.from(textRef.current.children) : [];
      const bar = barRef.current;
      const pct = pctRef.current;

      if (!root) {
        finishPreloader();
        return;
      }

      const counter = { value: 0 };
      const circumference = 2 * Math.PI * 74;

      if (ring) {
        gsap.set(ring, {
          strokeDasharray: circumference,
          strokeDashoffset: circumference,
        });
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => finishPreloader(),
      });
      tlRef.current = tl;

      if (logo) {
        tl.fromTo(
          logo,
          { scale: 0.86, opacity: 0, rotation: -8 },
          { scale: 1, opacity: 1, rotation: 0, duration: 0.5, force3D: true },
          0
        );
      }

      if (ring) {
        tl.to(
          ring,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.inOut",
          },
          0.08
        );
      }

      tl.to(
        counter,
        {
          value: 100,
          duration: 0.9,
          ease: "power2.inOut",
          onUpdate: () => {
            if (pct) {
              pct.textContent = `${String(Math.round(counter.value)).padStart(3, "0")}%`;
            }
          },
          onComplete: () => {
            if (pct) pct.textContent = "100%";
          },
        },
        0.08
      );

      if (bar) {
        tl.to(
          bar,
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.inOut",
            force3D: true,
          },
          0.08
        );
      }

      if (textItems.length > 0) {
        tl.fromTo(
          textItems,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.07, duration: 0.38, force3D: true },
          0.25
        );
      }

      tl.to(
        root,
        {
          yPercent: -100,
          duration: 0.55,
          ease: "power4.inOut",
          force3D: true,
        },
        "+=0.2"
      );

      return () => {
        tl.kill();
        if (tlRef.current === tl) tlRef.current = null;
      };
    },
    { scope: rootRef }
  );

  if (done) return null;

  return (
    <div
      ref={rootRef}
      data-preloader
      role="status"
      aria-label="Loading Sylhet Robotics Club"
      className="preloader-failsafe fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-surface lab-hairline-grid px-6 select-none touch-none"
    >
      {/* Top corner engineering markers */}
      <div className="pointer-events-none absolute top-[max(1.25rem,env(safe-area-inset-top))] left-5 right-5 flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-ink-muted sm:left-6 sm:right-6">
        <span>SRC · EST. 2026</span>
        <span>SYLHET, BANGLADESH</span>
      </div>

      {/* Center circular logo with precision calibration ring */}
      <div className="relative flex flex-col items-center">
        <div className="relative flex h-44 w-44 items-center justify-center">
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 160 160"
            aria-hidden="true"
          >
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="1"
              opacity="0.55"
            />
            <circle
              ref={ringRef}
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="var(--accent-copper)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div
            ref={logoWrapRef}
            className="relative h-32 w-32 overflow-hidden rounded-full border border-hairline bg-surface-lowest"
          >
            <Image
              src="/images/logo.png"
              alt="Sylhet Robotics Club emblem"
              fill
              priority
              sizes="128px"
              className="scale-[1.34] object-cover"
            />
          </div>
        </div>

        <div ref={textRef} className="mt-7 flex flex-col items-center text-center">
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-copper">
            INITIALIZING PRECISION LAB
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-[26px]">
            Sylhet Robotics Club
          </h2>
          <p className="mt-1 text-xs text-ink-variant sm:text-sm">
            Think. Create. Innovate. Represent Sylhet.
          </p>
        </div>

        {/* Hairline progress meter */}
        <div className="mt-7 flex w-56 items-center gap-3">
          <div className="h-[2px] flex-1 overflow-hidden bg-surface-container-high">
            <div
              ref={barRef}
              className="h-full w-full origin-left scale-x-0 bg-ink"
            />
          </div>
          <span
            ref={pctRef}
            className="font-mono-tabular w-10 text-right text-[11px] text-ink-muted"
          >
            000%
          </span>
        </div>
      </div>

      {/* Bottom marker & mobile-safe Skip button */}
      <div className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 right-5 z-20 flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-ink-muted sm:left-6 sm:right-6">
        <span>TEMUKI · SUST · SYLHET</span>
        <button
          type="button"
          data-no-magnetic
          onClick={finishPreloader}
          className="relative z-20 min-h-[42px] min-w-[76px] cursor-pointer touch-manipulation rounded-[4px] border border-hairline bg-surface-lowest px-4 py-2 text-[12px] font-medium tracking-[0.06em] text-ink transition-colors active:bg-surface-container hover:border-ink"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
