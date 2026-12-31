import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/AnalyticsConsent";
import type { SiteSettings } from "@/types/club";

export function Footer({ settings }: { settings: SiteSettings }) {

  return (
    <footer className="mt-auto border-t border-hairline bg-surface-low">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-9 w-9 overflow-hidden rounded-full border border-hairline bg-surface-lowest">
                <Image
                  src="/images/logo.png"
                  alt="Sylhet Robotics Club emblem"
                  fill
                  sizes="36px"
                  className="scale-[1.34] object-cover"
                />
              </span>
              <span className="font-display text-base font-semibold text-ink">
                {settings.clubName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-ink-variant">
              Independent, unpaid robotics, AI, and STEM engineering collective
              representing Sylhet &amp; Bangladesh. Office located at{" "}
              {settings.address}.
            </p>
            <p className="font-mono-tabular mt-3 text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {settings.motto}
            </p>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Club
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-ink-variant">
                <li>
                  <Link href="/about" className="hover:text-ink">
                    About &amp; Departments
                  </Link>
                </li>
                <li>
                  <Link href="/members" className="hover:text-ink">
                    Members
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-ink">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/achievements" className="hover:text-ink">
                    Achievements
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Programs
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-ink-variant">
                <li>
                  <Link href="/events" className="hover:text-ink">
                    Events &amp; Seminars
                  </Link>
                </li>
                <li>
                  <Link href="/olympiads" className="hover:text-ink">
                    Olympiads
                  </Link>
                </li>
                <li>
                  <Link href="/join" className="hover:text-ink">
                    Join Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                Connect
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-ink-variant">
                <li>
                  <Link href="/contact" className="hover:text-ink">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="font-mono-tabular whitespace-nowrap text-[11.5px] text-ink hover:text-copper"
                  >
                    {settings.email}
                  </a>
                </li>
                <li className="font-mono-tabular text-[12px]">{settings.phone}</li>
                <li className="flex items-center gap-3 pt-1 text-[12px]">
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-hairline underline-offset-4 hover:text-ink"
                  >
                    Facebook
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-hairline underline-offset-4 hover:text-ink"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 border-t border-hairline pt-6 text-[12px] text-ink-muted lg:flex-row lg:items-center lg:justify-between">
          <span>
            © {settings.foundingYear} {settings.clubName}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy" className="hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/cookies" className="hover:text-ink">
              Cookie Policy
            </Link>
            <CookieSettingsButton />
          </div>
          <span className="font-mono-tabular text-[11px]">
            {settings.address} · {settings.country}
          </span>
        </div>
      </div>
    </footer>
  );
}
