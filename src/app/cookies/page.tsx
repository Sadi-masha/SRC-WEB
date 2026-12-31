import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/AnalyticsConsent";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Which cookies and browser storage Sylhet Robotics Club uses, including preference storage and optional Google Analytics cookies that load only after consent.",
};

export default async function CookiePolicyPage() {
  const settings = await liveClubData.getSiteSettings();

  return (
    <LegalPage eyebrow="LEGAL · COOKIES" title="Cookie Policy" updated="31 December 2026">
      <LegalSection title="Cookies and similar storage">
        <p>
          Cookies are small text files stored by your browser. We also use browser
          localStorage and sessionStorage for preferences and basic site functionality.
          This policy explains what this website uses and why.
        </p>
      </LegalSection>

      <LegalSection title="Strictly necessary storage">
        <p>These items are needed for core functionality and are always active:</p>
        <ul>
          <li>
            <strong>
              <code>src_analytics_consent</code> (localStorage).
            </strong>{" "}
            Remembers whether you accepted or rejected optional analytics so we do not ask
            on every page. It remains in your browser until you clear site data or change
            your choice.
          </li>
          <li>
            <strong>
              <code>src_preloader_seen</code> (sessionStorage).
            </strong>{" "}
            Remembers that the intro animation has already played during the current
            browser session. It is cleared when you close the tab or browser.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Optional analytics (only after consent)">
        <p>
          When analytics is enabled for the site and you choose &quot;Accept
          analytics&quot;, we load Google Analytics 4. Until you accept, the Google
          Analytics script is never loaded and no analytics cookies are set by us.
        </p>
        <p>
          After you accept, Google Analytics may set cookies such as <code>_ga</code> and{" "}
          <code>_ga_&lt;measurement-id&gt;</code> to distinguish visitors and sessions and
          understand page usage. These cookies typically expire after up to two years.
          Google receives information such as your approximate location, device and
          browser details, pages viewed, and interactions. For details, see Google&apos;s{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
          >
            Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="https://policies.google.com/technologies/cookies"
            target="_blank"
            rel="noreferrer"
          >
            How Google uses cookies
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Managing your choice">
        <p>
          You can change your analytics choice at any time. When analytics is configured,
          use Cookie Settings below or in the footer to accept or reject analytics. If you
          reject after previously accepting, we disable measurement for this property and
          remove the Google Analytics cookies we can access. Reloading the page after
          withdrawing consent ensures no Google Analytics code remains loaded.
        </p>
        <p>
          You can also clear cookies and site data or block cookies in your browser
          settings. Blocking strictly necessary storage may affect site functionality or
          preference memory.
        </p>
        <div className="pt-1">
          <CookieSettingsButton
            label="Open cookie settings"
            className="inline-flex cursor-pointer items-center justify-center rounded-[4px] border border-hairline bg-surface-low px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-ink"
          />
        </div>
      </LegalSection>

      <LegalSection title="Updates and contact">
        <p>
          See our <Link href="/privacy">Privacy Policy</Link> for how we handle personal
          information. If you have questions about this policy, email{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
