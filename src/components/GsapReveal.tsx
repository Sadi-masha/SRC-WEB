"use client";

import { useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

interface GsapRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  delay?: number;
}

/**
 * Scroll-triggered GSAP container that animates direct children (or `.gsap-item`
 * descendants when present) using transform + opacity only.
 */
export function GsapReveal({
  children,
  className = "",
  stagger = 0.08,
  y = 22,
  delay = 0,
}: GsapRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion() || !containerRef.current) return;

      const flagged = containerRef.current.querySelectorAll(".gsap-item");
      const targets =
        flagged.length > 0
          ? Array.from(flagged)
          : Array.from(containerRef.current.children);

      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
