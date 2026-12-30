"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type DropdownKey = "about" | "programs";

interface DropdownItem {
  href: string;
  label: string;
  description: string;
  badge?: string;
}

const dropdownMenus: Record<
  DropdownKey,
  { label: string; activePrefixes: string[]; items: DropdownItem[] }
> = {
  about: {
    label: "About",
    activePrefixes: ["/about", "/members", "/achievements"],
    items: [
      {
        href: "/about",
        label: "Our Story & Mission",
        description: "Vision, facilities & club philosophy",
      },
      {
        href: "/about#departments",
        label: "Departments",
        description: "Hardware (9) & Software (10) sub-teams",
      },
      {
        href: "/members",
        label: "Members Directory",
        description: "30+ active student builders & leads",
      },
      {
        href: "/achievements",
        label: "Achievements",
        description: "10+ national & international awards",
      },
    ],
  },
  programs: {
    label: "Programs",
    activePrefixes: ["/olympiads", "/events"],
    items: [
      {
        href: "/olympiads",
        label: "STEM Olympiad 2027",
        description: "Online edition · Registration & syllabus",
        badge: "OPEN",
      },
      {
        href: "/events",
        label: "Events & Seminars",
        description: "Workshops, outreach & prize ceremonies",
      },
    ],
  },
};

export function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey | null>("programs");

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isPathActive = (href: string) => {
    const clean = href.split("#")[0];
    if (clean === "/") return pathname === "/";
    return pathname === clean || pathname.startsWith(`${clean}/`);
  };

  const isDropdownActive = (key: DropdownKey) =>
    dropdownMenus[key].activePrefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleHoverEnter = (key: DropdownKey) => {
    clearCloseTimer();
    setOpenDropdown(key);
  };

  const handleHoverLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const closeAll = () => {
    clearCloseTimer();
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  // Close menus on outside click or Escape key
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Animate desktop dropdown panel & items with GSAP
  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!openDropdown || !menuPanelRef.current) return;
      if (prefersReducedMotion()) return;

      const panel = menuPanelRef.current;
      const items = panel.querySelectorAll(".nav-dd-item");

      gsap.fromTo(
        panel,
        { opacity: 0, y: -8, scale: 0.97, transformOrigin: "top left" },
        { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "power3.out", force3D: true }
      );

      gsap.fromTo(
        items,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, stagger: 0.04, duration: 0.22, delay: 0.04, ease: "power2.out" }
      );
    },
    { scope: headerRef, dependencies: [openDropdown] }
  );

  // Animate mobile drawer with GSAP
  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!mobileOpen || !mobileMenuRef.current || prefersReducedMotion()) return;

      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.26, ease: "power3.out", force3D: true }
      );
    },
    { scope: headerRef, dependencies: [mobileOpen] }
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-hairline bg-surface/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-8">
        {/* Brand lockup (clicking navigates Home) */}
        <Link
          href="/"
          data-no-magnetic
          onClick={closeAll}
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-hairline bg-surface-lowest">
            <Image
              src="/images/logo.png"
              alt="Sylhet Robotics Club logo"
              fill
              sizes="36px"
              className="scale-[1.34] object-cover"
              priority
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
              Sylhet Robotics Club
            </span>
            <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              EST. 2026
            </span>
          </span>
        </Link>

        {/* Clean 4-item Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {/* About dropdown */}
          {(["about"] as DropdownKey[]).map((key) => {
            const menu = dropdownMenus[key];
            const isOpen = openDropdown === key;
            const active = isDropdownActive(key);

            return (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => handleHoverEnter(key)}
                onMouseLeave={handleHoverLeave}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenDropdown(isOpen ? null : key)}
                  className={`relative inline-flex cursor-pointer items-center gap-1 py-1.5 text-[14px] font-medium transition-colors duration-150 ${
                    active || isOpen
                      ? "text-ink after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-copper"
                      : "text-ink-variant hover:text-ink"
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-ink" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    ref={menuPanelRef}
                    role="menu"
                    className="absolute top-full left-0 mt-2.5 w-[276px] rounded-[6px] border border-hairline bg-surface-lowest p-1.5"
                  >
                    {menu.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        data-no-magnetic
                        onClick={closeAll}
                        className="nav-dd-item group flex items-start justify-between gap-3 rounded-[4px] px-3 py-2.5 transition-colors hover:bg-surface-low"
                      >
                        <div>
                          <div className="text-[13.5px] font-medium text-ink">
                            {item.label}
                          </div>
                          <div className="mt-0.5 text-[12px] text-ink-muted">
                            {item.description}
                          </div>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-copper group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Projects standalone link */}
          <Link
            href="/projects"
            data-magnetic
            onClick={closeAll}
            className={`relative py-1.5 text-[14px] font-medium transition-colors duration-150 ${
              isPathActive("/projects")
                ? "text-ink after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-copper"
                : "text-ink-variant hover:text-ink"
            }`}
          >
            Projects
          </Link>

          {/* Programs dropdown */}
          {(["programs"] as DropdownKey[]).map((key) => {
            const menu = dropdownMenus[key];
            const isOpen = openDropdown === key;
            const active = isDropdownActive(key);

            return (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => handleHoverEnter(key)}
                onMouseLeave={handleHoverLeave}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenDropdown(isOpen ? null : key)}
                  className={`relative inline-flex cursor-pointer items-center gap-1 py-1.5 text-[14px] font-medium transition-colors duration-150 ${
                    active || isOpen
                      ? "text-ink after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-copper"
                      : "text-ink-variant hover:text-ink"
                  }`}
                >
                  <span>{menu.label}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-copper"
                  />
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-ink" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    ref={menuPanelRef}
                    role="menu"
                    className="absolute top-full left-0 mt-2.5 w-[276px] rounded-[6px] border border-hairline bg-surface-lowest p-1.5"
                  >
                    {menu.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        data-no-magnetic
                        onClick={closeAll}
                        className="nav-dd-item group flex items-start justify-between gap-3 rounded-[4px] px-3 py-2.5 transition-colors hover:bg-surface-low"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-[13.5px] font-medium text-ink">
                            <span>{item.label}</span>
                            {item.badge && (
                              <span className="font-mono-tabular rounded-[4px] bg-copper-container px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-copper-ink">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-[12px] text-ink-muted">
                            {item.description}
                          </div>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-copper group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Contact standalone link */}
          <Link
            href="/contact"
            data-magnetic
            onClick={closeAll}
            className={`relative py-1.5 text-[14px] font-medium transition-colors duration-150 ${
              isPathActive("/contact")
                ? "text-ink after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-copper"
                : "text-ink-variant hover:text-ink"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/join"
            data-magnetic
            onClick={closeAll}
            className="hidden rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#2f3133] sm:inline-flex"
          >
            Join Us
          </Link>

          <button
            type="button"
            data-no-magnetic
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-[4px] border border-hairline bg-surface-lowest text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile grouped menu */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hairline bg-surface px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {/* About accordion */}
            {(["about", "programs"] as DropdownKey[]).map((key) => {
              const menu = dropdownMenus[key];
              const expanded = mobileExpanded === key;
              return (
                <div key={key} className="border-b border-hairline/70 pb-1">
                  <button
                    type="button"
                    data-no-magnetic
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : key)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-[4px] px-3 py-2.5 text-left text-[14px] font-medium text-ink"
                  >
                    <span className="flex items-center gap-2">
                      <span>{menu.label}</span>
                      {key === "programs" && (
                        <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                      )}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                        expanded ? "rotate-180 text-ink" : ""
                      }`}
                    />
                  </button>

                  {expanded && (
                    <div className="mb-1 ml-3 flex flex-col border-l border-hairline pl-3">
                      {menu.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="flex items-center justify-between rounded-[4px] px-2.5 py-2 text-[13.5px] text-ink-variant hover:bg-surface-low hover:text-ink"
                        >
                          <span>{item.label}</span>
                          {item.badge && (
                            <span className="font-mono-tabular rounded-[4px] bg-copper-container px-1.5 py-0.5 text-[10px] font-medium text-copper-ink">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/projects"
              onClick={closeAll}
              className="rounded-[4px] px-3 py-2.5 text-[14px] font-medium text-ink hover:bg-surface-low"
            >
              Projects
            </Link>

            <Link
              href="/contact"
              onClick={closeAll}
              className="rounded-[4px] px-3 py-2.5 text-[14px] font-medium text-ink hover:bg-surface-low"
            >
              Contact
            </Link>

            <Link
              href="/join"
              onClick={closeAll}
              className="mt-3 flex items-center justify-center rounded-[4px] bg-ink px-4 py-2.5 text-[14px] font-medium text-white"
            >
              Join Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
