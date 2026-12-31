import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { liveClubData } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Sylhet Robotics Club collects, uses, stores, and protects personal information submitted through its website, including membership applications, contact enquiries, and optional Google Analytics.",
};

export default async function PrivacyPolicyPage() {
  const settings = await liveClubData.getSiteSettings();

  return (
    <LegalPage eyebrow="LEGAL · PRIVACY" title="Privacy Policy" updated="31 December 2026">
      <LegalSection title="Who we are">
        <p>
          {settings.clubName} (&quot;SRC&quot;, &quot;we&quot;, &quot;us&quot;, or
          &quot;our&quot;) is a student-led robotics, AI, and STEM collective based at{" "}
          {settings.address}, {settings.country}. This policy explains how we handle
          personal information when you use our website or submit a form.
        </p>
        <p>
          Questions about this policy or your information can be sent to{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a> or by phone at{" "}
          <span className="font-mono-tabular">{settings.phone}</span>.
        </p>
      </LegalSection>

      <LegalSection title="Information we collect">
        <p>We collect only what is needed to run the club and respond to you:</p>
        <ul>
          <li>
            <strong>Membership applications.</strong> When you use the Join Us form, we
            collect your full name, email address, phone/WhatsApp number, district or
            city, preferred department and sub-team, institution, relevant achievements,
            technical skill area, motivation, and confirmation that you accept the member
            commitment.
          </li>
          <li>
            <strong>Contact enquiries.</strong> When you use the Contact form, we collect
            your name, email address, enquiry type, and message.
          </li>
          <li>
            <strong>Technical and security data.</strong> Our hosting provider may
            automatically process basic request data such as IP address, browser type,
            device information, requested pages, and timestamps to deliver the site
            securely and prevent abuse.
          </li>
          <li>
            <strong>Analytics data (optional).</strong> If analytics is enabled and you
            accept analytics cookies, Google Analytics 4 may collect information about
            your device and browser, approximate location derived from IP address, pages
            visited, referring pages, and interactions on the site. Analytics is never
            loaded before you opt in.
          </li>
          <li>
            <strong>Preference storage.</strong> We store your cookie choice in your
            browser&apos;s localStorage and use sessionStorage to remember whether the
            intro animation has already been shown. These do not identify you.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use information">
        <ul>
          <li>Review and respond to membership applications and enquiries.</li>
          <li>
            Communicate with applicants, members, collaborators, and the public about club
            activities and events such as STEM Olympiads.
          </li>
          <li>Maintain, secure, and improve the website.</li>
          <li>
            Understand aggregate traffic and page usage if you choose to allow analytics.
          </li>
        </ul>
        <p>
          We do not sell personal information, and we do not use information submitted
          through our forms for advertising.
        </p>
      </LegalSection>

      <LegalSection title="Service providers">
        <p>We rely on service providers to operate the site:</p>
        <ul>
          <li>
            <strong>Supabase</strong> — database and file storage for website content,
            submitted forms, and uploaded media.
          </li>
          <li>
            <strong>Resend</strong> — delivery of notification emails for membership
            applications and contact enquiries.
          </li>
          <li>
            <strong>Vercel</strong> — website hosting, delivery, and request logs.
          </li>
          <li>
            <strong>Google Analytics</strong> — optional traffic measurement, only after
            you accept analytics. See Google&apos;s privacy policy at{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer"
            >
              policies.google.com/privacy
            </a>
            .
          </li>
        </ul>
        <p>
          These providers process information on our behalf or as independent controllers
          under their own terms and privacy policies. We may also disclose information if
          required by law or to protect the club, our members, or site visitors.
        </p>
      </LegalSection>

      <LegalSection title="Cookies and analytics">
        <p>
          Our <Link href="/cookies">Cookie Policy</Link> explains the cookies and browser
          storage used on the site. You can accept or reject analytics at any time
          through Cookie Settings in the footer (when analytics is enabled) or by
          clearing site data in your browser.
        </p>
      </LegalSection>

      <LegalSection title="Retention and security">
        <p>
          We keep membership applications and contact enquiries only for as long as
          needed to review them, manage club participation, respond to you, or meet legal
          obligations. Analytics data is retained according to the retention settings of
          our Google Analytics property.
        </p>
        <p>
          We use reasonable technical and organisational safeguards, including
          access-controlled admin tools and encrypted connections, to protect information.
          No internet transmission or storage system is completely secure, so we cannot
          guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="Your choices and rights">
        <p>
          You may ask us to access, correct, or delete the personal information you
          submitted, or object to its use, by emailing{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a>. We may need to verify
          your request before acting on it. You can withdraw analytics consent at any
          time without affecting the rest of the site.
        </p>
      </LegalSection>

      <LegalSection title="Students and children">
        <p>
          Many of our activities are for students. If you are under 18, please use our
          forms with the knowledge and permission of a parent or guardian. If you believe
          a child has submitted personal information without appropriate consent, contact
          us so we can remove it.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          We may update this policy as the club or its tools change. We will revise the
          &quot;Last updated&quot; date above and, where appropriate, provide a more
          prominent notice on the site.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
