"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Smooth Precision Lab route transition for in-site navigation.
 * Plays a crisp top hairline sweep + gentle vertical content settle
 * whenever the user switches pages (never replays the full preloader).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFirstRenderRef = useRef(true);
  const scopeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();

      // Skip on initial mount so the entrance doesn't fight with the Preloader
      if (isFirstRenderRef.current) {
        isFirstRenderRef.current = false;
        return;
      }

      if (prefersReducedMotion()) return;

      const content = contentRef.current;
      const bar = progressRef.current;

      if (bar) {
        gsap.killTweensOf(bar);
        gsap
          .timeline()
          .set(bar, { scaleX: 0, opacity: 1, transformOrigin: "left center" })
          .to(bar, { scaleX: 1, duration: 0.36, ease: "power2.out", force3D: true })
          .to(bar, { opacity: 0, duration: 0.24, ease: "power2.out" }, "+=0.04");
      }

      if (content) {
        gsap.killTweensOf(content);
        gsap.fromTo(
          content,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    },
    { scope: scopeRef, dependencies: [pathname] }
  );

  return (
    <div ref={scopeRef} className="relative flex-1">
      {/* Subtle copper hairline sweep at top of viewport during page switches */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left scale-x-0 bg-copper opacity-0"
      />
      <div ref={contentRef} className="min-h-full">
        {children}
      </div>
    </div>
  );
}
