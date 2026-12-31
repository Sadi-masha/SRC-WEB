# Google Analytics 4 (GA4) SOP — Sylhet Robotics Club

**Last updated:** 31 December 2026  
**Owner:** Club web/admin lead  
**Status:** Consent-gated GA4 integration is installed. Analytics stays fully off until a Measurement ID is configured.

---

## 1. How the integration works

- **Environment variable:** `NEXT_PUBLIC_GA_MEASUREMENT_ID` (format `G-XXXXXXXXXX`).
- **One-time prompt:** Public visitors see the cookie consent popup asking “Do you accept our cookies and privacy policy?” with **Accept** and **Reject** buttons until they make a choice. The choice is stored in localStorage (`src_analytics_consent`), so the popup does not ask again on later visits.
- **No ID / invalid ID:** No Google Analytics script is loaded and no requests are sent to Google. The consent popup can still be answered and saved, but Accept/Reject has no analytics effect.
- **Before consent:** `gtag.js` and Google Analytics cookies are never loaded.
- **After “Accept”:** Consent is saved in localStorage (`src_analytics_consent`), GA4 loads (when a valid ID is configured), and page views are sent. Next.js App Router route changes are page views handled by GA4 Enhanced Measurement.
- **After “Reject”:** Consent is saved as denied, GA4 is disabled for the property (`ga-disable-<ID>`), and accessible `_ga*` cookies are cleared. Fresh page loads with denied consent never load `gtag.js`. If someone rejects after accepting in the same tab, the already-loaded `gtag.js` stays in memory but is disabled; a reload clears it.
- **Changing your mind:** Footer **Cookie Settings** (and the button on `/cookies`) reopens the popup at any time. Rejecting after accepting disables measurement and clears cookies.
- **Admin panel excluded:** The analytics/consent component is only mounted in the public site chrome, not on `/src-vault` pages.
- **Legal pages:** `/privacy` (Privacy Policy) and `/cookies` (Cookie Policy), linked in the footer.

Implementation files:

- `src/components/AnalyticsConsent.tsx` — consent banner, localStorage choice, GA loader, cookie cleanup, footer trigger.
- `src/components/PublicChrome.tsx` — mounts the consent/analytics component on public pages only.
- `src/components/Footer.tsx` — Privacy Policy, Cookie Policy, and Cookie Settings links.
- `src/app/privacy/page.tsx`, `src/app/cookies/page.tsx` — legal pages.
- `.env.local.example` — documents the environment variable.

---

## 2. One-time GA4 setup

1. Sign in at [analytics.google.com](https://analytics.google.com) with the club's Google account.
2. Go to **Admin → Create → Property**.
   - Property name: `Sylhet Robotics Club`
   - Reporting time zone: `Bangladesh (GMT+06:00)`
   - Currency: `BDT` (or the currency your team prefers)
3. Create a **Web** data stream under the property.
   - Stream name: `Sylhet Robotics Club Website`
   - Website URL: `https://sylhet-robotics-club.vercel.app`
4. Open the web stream and copy the **Measurement ID** from the stream details (also visible under **Admin → Data streams**). It looks like `G-ABC123XYZ4`.
5. In **Admin → Data settings → Data retention**, choose **14 months** (the longest standard GA4 option) and save.
6. In **Admin → Data streams → [your web stream] → Enhanced measurement**:
   - Keep **Enhanced measurement** enabled.
   - Open the **Page views** settings (gear icon) and confirm **Page changes based on browser history events** is enabled. This is what records Next.js App Router (single-page) navigations as page views.
   - Do not add a second manual `page_view` snippet; the site does not send manual page views, avoiding duplicate counts.
7. Optional privacy hardening in GA4:
   - Keep **Google signals** off unless the club specifically needs cross-device demographics/remarketing.
   - Review data-sharing options under **Admin → Account settings / Data collection** and disable optional sharing that the club does not need.
8. Add club administrators under **Admin → Access management** with the minimum role they need (Viewer or Editor). Use Google accounts with 2-Step Verification; avoid sharing one password.

---

## 3. Add the Measurement ID to the website

### Local development (`.env.local`)

Add this line to `.env.local` (never commit this file):

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

`.env.local.example` shows the variable name with an empty value.

### Vercel production deployment

1. Open the Vercel project for the website.
2. Go to **Settings → Environment Variables**.
3. Add `NEXT_PUBLIC_GA_MEASUREMENT_ID` with the real `G-...` value for **Production** (and **Preview** if you want analytics there too).
4. Redeploy the project. `NEXT_PUBLIC_*` values are embedded at build time, so changing the variable alone does not update an existing deployment.
5. Confirm the deployed site shows the consent banner on a fresh visit.

To disable analytics again, remove/clear the variable in Vercel and redeploy. Do not hardcode the ID in source files or add another analytics tag.

---

## 4. Verification checklist after deploying the ID

Use a private/incognito window or clear site data for the domain before each test.

1. **No pre-consent tracking**
   - Open the site with DevTools → Network filtered by `google`.
   - Before clicking anything: no requests to `googletagmanager.com` or `google-analytics.com`.
   - In DevTools → Application: no `_ga` cookies. The popup is visible.
2. **Reject path**
   - Click **Reject**.
   - Banner closes. Network still shows no Google requests and no `_ga` cookies.
   - Reload the page: the popup stays closed and no Google requests occur.
   - Open footer **Cookie Settings** to confirm the popup can be reopened.
3. **Accept path**
   - Clear site data, reload, and click **Accept**.
   - Network should show `gtag/js?id=G-...` and collection requests to `google-analytics.com`.
   - DevTools → Application → Cookies should show `_ga` (and `_ga_<ID>`).
   - localStorage should contain `src_analytics_consent = granted`.
4. **Route changes**
   - Accept analytics, then navigate between pages using the navbar (for example Home → About → Join).
   - In GA4 **Reports → Realtime** (or Network collection requests), confirm a page view is recorded for each route without a full page reload.
5. **Withdraw consent**
   - Open footer **Cookie Settings**, then click **Reject**.
   - `_ga*` cookies are cleared and measurement is disabled immediately. Reload the page to confirm no Google requests occur on a denied load.
6. **Admin area**
   - Visit `/src-vault` (login/admin panel) and confirm no GA/consent component is rendered there.
7. **GA4 Realtime**
   - After accepting, your visit should appear in **Reports → Realtime** within a minute or two. Standard reports can take 24–48 hours to populate.

---

## 5. Routine operating procedure

- **Weekly / monthly review:** Check **Reports → Realtime**, **Reports → Engagement → Pages and screens**, **Reports → Acquisition → Traffic acquisition**, and **Reports → Tech → Tech details** for traffic patterns, broken pages, or unexpected referrals.
- **Remember consent limits numbers:** Visitors who reject analytics are not counted. Consent-mode/consent-gated traffic is always a subset of total visitors.
- **Internal traffic:** If club members frequently visit the public site, consider a GA4 internal-traffic data filter based on a stable office IP (or ask members to use a dedicated browser for testing). Do not rely on IP filtering for access control.
- **Access hygiene:** Review **Admin → Access management** quarterly; remove people who leave the club. Keep 2-Step Verification required on the Google account.
- **Privacy requests:** If someone asks what data is stored about them or asks for deletion, check Supabase (`membership_applications`, `contact_inquiries`) and reply from the club email. GA4 does not identify named individuals; use GA4's data-deletion tooling only if a request specifically concerns analytics identifiers.
- **Quarterly review:** Re-read `/privacy` and `/cookies` against actual tools in use (Supabase, Resend, Vercel, GA4, any new embeds). Update the “Last updated” date when practices change.
- **Do not add new trackers casually:** Any new marketing pixel, heatmap, chat widget, or tag manager container requires a privacy review and, if it uses optional storage, a new consent category before launch.

---

## 6. Troubleshooting

| Symptom | Checks |
| --- | --- |
| Popup does not appear on the live site | If the browser already has a saved choice, this is expected; use **Cookie Settings** or clear site data to see it. Otherwise confirm the latest deployment is live and the page is a public route (not `/src-vault`). The popup is not tied to the GA ID. |
| Popup appears, but GA4 Realtime shows nothing | Is `NEXT_PUBLIC_GA_MEASUREMENT_ID` set in Vercel with a valid `G-...` value? Did you redeploy after changing it? Check whether the visitor chose Reject; check for ad blockers/script blockers; verify the Measurement ID matches the correct GA4 property; confirm the Network tab shows `gtag/js` and collection requests after accepting. |
| Initial page counted twice | Confirm **Page changes based on browser history events** is enabled and that no other manual `page_view` event or second GA snippet was added. |
| SPA navigation not counted | In GA4, confirm Enhanced Measurement → Page views → browser-history setting is ON. Also check the Network tab after navigation while consent is granted. |
| Popup keeps appearing | The browser is clearing/blocking localStorage, or the visitor is in private browsing. The choice still works for the current page until storage is available. |
| Analytics should be turned off completely | Remove `NEXT_PUBLIC_GA_MEASUREMENT_ID` from Vercel and redeploy. No GA script will load; the consent popup remains for unanswered first visits and Cookie Settings still reopens it. |
| Admin pages show in GA | Admin pages are excluded when loaded normally because the analytics component is not mounted on `/src-vault`. If you navigate from a tracked public page into admin in the same tab without a full reload, a page view could occur; admin staff should open `/src-vault` in a fresh load or separate tab. |

---

## 7. Guardrails

- Never commit `.env.local`, API keys, or the GitHub token. The Measurement ID is not a secret, but keep it in environment configuration for consistency.
- No GA script, GA cookie, or GA request may run before the visitor has accepted analytics (saved **Accept** choice).
- Keep the **Accept** and **Reject** choices visible together on the popup. Show the popup only until the visitor chooses, then remember that choice in localStorage unless they reopen **Cookie Settings**.
- If the club later adds Google Ads conversion tracking or any other Google product, update the privacy/cookie pages and SOP first, and review consent requirements.
- Update this SOP and the legal page dates whenever the GA4 setup, consent behavior, or service providers change.
