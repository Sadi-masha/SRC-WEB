"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import type { SiteSettings } from "@/types/club";

interface HomeHeroProps {
  settings: SiteSettings;
}

export function HomeHero({ settings }: HomeHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (prefersReducedMotion() || !heroRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-stagger",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.09, duration: 0.65, clearProps: "transform" }
      ).fromTo(
        ".hero-media",
        { y: 26, opacity: 0, scale: 0.985 },
        { y: 0, opacity: 1, scale: 1, duration: 0.75, clearProps: "transform" },
        "-=0.35"
      );
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className="pt-12 pb-12 sm:pt-16 sm:pb-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Link
            href="/olympiads/stem-olympiad-2027"
            className="hero-stagger group inline-flex max-w-full items-center gap-2.5 rounded-[4px] border border-hairline bg-surface-lowest px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-colors duration-150 hover:border-ink sm:text-[13px]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-copper"
            />
            <span className="truncate">{settings.heroBadge}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink" />
          </Link>

          <h1 className="hero-stagger mt-6 font-display text-[34px] leading-[1.12] font-semibold tracking-[-0.025em] text-ink sm:text-[54px] sm:leading-[1.08]">
            {settings.heroHeadline}
          </h1>

          <p className="hero-stagger mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-variant sm:text-[17px]">
            {settings.heroSubheadline}
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2f3133]"
            >
              <span>Join Us</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/olympiads"
              className="inline-flex items-center rounded-[4px] border border-hairline bg-surface-lowest px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-ink"
            >
              Olympiads
            </Link>
          </div>
        </div>

        <div className="hero-media mt-10 overflow-hidden rounded-[8px] border border-hairline bg-surface-lowest sm:mt-12">
          <div className="relative aspect-[16/9] w-full sm:aspect-[21/10]">
            <Image
              src={settings.heroImage}
              alt="Sylhet Robotics Club students collaborating on a six-wheel autonomous rover prototype"
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
