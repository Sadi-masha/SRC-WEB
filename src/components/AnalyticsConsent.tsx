"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const CONSENT_STORAGE_KEY = "src_analytics_consent";
const CONSENT_CHANGE_EVENT = "src:analytics-consent-change";
const OPEN_SETTINGS_EVENT = "src:open-cookie-settings";
const GA_SCRIPT_ID = "src-ga4-script";
const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;
const GA_COOKIE_PREFIXES = ["_ga_", "_gac_", "_gcl_"];

type ConsentChoice = "granted" | "denied";
type ConsentSnapshot = ConsentChoice | "undecided" | "unknown";

interface AnalyticsWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
}

let inMemoryConsent: ConsentChoice | null = null;

function readConsentSnapshot(): ConsentSnapshot {
  if (typeof window === "undefined") return "unknown";

  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    // Ignore storage errors and use the in-memory fallback below.
  }

  return inMemoryConsent ?? "undecided";
}

function subscribeToConsent(onStoreChange: () => void): () => void {
  window.addEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function saveConsent(choice: ConsentChoice): void {
  inMemoryConsent = choice;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // The choice still applies for the current page view.
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

function getMeasurementId(): string | null {
  const raw = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "")
    .trim()
    .toUpperCase();
  return GA_MEASUREMENT_ID_PATTERN.test(raw) ? raw : null;
}

function clearAnalyticsCookies(): void {
  const hostname = window.location.hostname;
  const domains = ["", hostname, `.${hostname}`];

  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name) continue;

    const isAnalyticsCookie =
      name === "_ga" ||
      name === "_gid" ||
      name === "_gat" ||
      GA_COOKIE_PREFIXES.some((prefix) => name.startsWith(prefix));

    if (!isAnalyticsCookie) continue;

    for (const domain of domains) {
      const domainAttr = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
    }
  }

  try {
    window.localStorage.removeItem("_gcl_ls");
  } catch {
    // Ignore storage errors in restricted browsers.
  }
}

function loadGoogleAnalytics(measurementId: string): void {
  const analyticsWindow = window as AnalyticsWindow;
  const dataLayer = (analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? []);

  let gtag = analyticsWindow.gtag;
  if (typeof gtag !== "function") {
    gtag = (...args: unknown[]) => {
      dataLayer.push(args);
    };
    analyticsWindow.gtag = gtag;
  }

  gtag("js", new Date());
  gtag("config", measurementId, { send_page_view: true });

  if (document.getElementById(GA_SCRIPT_ID)) return;

  const script = document.createElement("script");
  script.id = GA_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function AnalyticsConsent() {
  const measurementId = getMeasurementId();
  const consentState = useSyncExternalStore(
    subscribeToConsent,
    readConsentSnapshot,
    () => "unknown" as ConsentSnapshot
  );
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const scriptLoadedRef = useRef(false);

  const consent: ConsentChoice | null =
    consentState === "granted" || consentState === "denied" ? consentState : null;
  const isOpen =
    measurementId !== null && (isSettingsOpen || consentState === "undecided");

  useEffect(() => {
    if (!measurementId) return;

    const analyticsWindow = window as AnalyticsWindow;
    const disableKey = `ga-disable-${measurementId}`;
    (analyticsWindow as unknown as Record<string, unknown>)[disableKey] =
      consent !== "granted";

    if (consent === "granted") {
      if (!scriptLoadedRef.current) {
        scriptLoadedRef.current = true;
        loadGoogleAnalytics(measurementId);
      }
      return;
    }

    if (consent === "denied") {
      clearAnalyticsCookies();
    }
  }, [consent, measurementId]);

  useEffect(() => {
    if (!measurementId) return;

    const handleOpen = () => setIsSettingsOpen(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpen);
  }, [measurementId]);

  useEffect(() => {
    if (!isOpen || consent === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsSettingsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [consent, isOpen]);

  function handleChoice(choice: ConsentChoice) {
    saveConsent(choice);
    setIsSettingsOpen(false);
  }

  if (!measurementId || !isOpen) return null;

  const canDismiss = consent !== null;

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-[440px] rounded-[6px] border border-hairline bg-surface-lowest p-5 shadow-[0_16px_48px_rgba(26,28,30,0.18)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:mx-0 sm:w-[420px]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono-tabular text-[10.5px] font-medium uppercase tracking-[0.14em] text-copper">
            Privacy controls
          </span>
          <h2
            id="cookie-consent-title"
            className="mt-1 font-display text-[19px] font-semibold tracking-tight text-ink"
          >
            Analytics cookies
          </h2>
        </div>
        {canDismiss && (
          <button
            type="button"
            onClick={() => setIsSettingsOpen(false)}
            aria-label="Close cookie settings"
            className="-mt-1 -mr-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] text-ink-muted transition-colors hover:bg-surface-low hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="mt-2.5 text-[13px] leading-relaxed text-ink-variant">
        Essential storage keeps this site working. With your permission, Google
        Analytics helps us understand which pages are visited. Nothing optional
        loads until you choose.
      </p>

      {consent && (
        <p className="font-mono-tabular mt-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
          Current choice:{" "}
          {consent === "granted" ? "Analytics allowed" : "Essential only"}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice("granted")}
          className="inline-flex cursor-pointer items-center justify-center rounded-[4px] bg-ink px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#2f3133]"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={() => handleChoice("denied")}
          className="inline-flex cursor-pointer items-center justify-center rounded-[4px] border border-hairline bg-surface-low px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-ink"
        >
          Reject analytics
        </button>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1 border-t border-hairline pt-3 text-[12px] text-ink-muted">
        <Link
          href="/cookies"
          className="underline decoration-hairline underline-offset-4 hover:text-ink"
        >
          Cookie Policy
        </Link>
        <Link
          href="/privacy"
          className="underline decoration-hairline underline-offset-4 hover:text-ink"
        >
          Privacy Policy
        </Link>
      </div>
    </section>
  );
}

export function CookieSettingsButton({
  label = "Cookie Settings",
  className,
}: {
  label?: string;
  className?: string;
}) {
  const measurementId = getMeasurementId();
  if (!measurementId) return null;

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
      className={
        className ??
        "cursor-pointer underline decoration-hairline underline-offset-4 hover:text-ink"
      }
    >
      {label}
    </button>
  );
}
