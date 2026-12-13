"use client";

import { useTranslations } from "next-intl";
import { Suspense, useEffect, useState } from "react";

import { GaScripts } from "./ga-scripts";
import { PostHogPageview } from "./posthog-pageview";
import { Button } from "@/components/ui/button";

const CONSENT_KEY = "sl_consent";
type ConsentDecision = "granted" | "denied";

function readStoredConsent(): ConsentDecision | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function storeConsent(decision: ConsentDecision): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, decision);
  } catch {
    // ignore storage failures (quota, disabled storage, private mode)
  }
}

/**
 * Lightweight, dismissible cookie-consent banner. Shown only when no decision
 * is stored in localStorage (`sl_consent`). On a decision it updates GA4
 * Consent Mode and PostHog opt-in/out, then hides itself.
 *
 * Fixed to the bottom and contains its own space, so it never causes layout
 * shift in the document flow.
 */
export function ConsentBanner() {
  const t = useTranslations("consent");
  const [consent, setConsent] = useState<ConsentDecision | null>();

  useEffect(() => {
    setConsent(readStoredConsent());
  }, []);

  function decide(decision: ConsentDecision) {
    storeConsent(decision);
    setConsent(decision);

    // Broadcast the decision so consent-deferred trackers (Yandex Metrika has no
    // native consent mode, so it only loads its tag now) can initialise without
    // a page reload. Stored under the same `sl_consent` key they read on mount.
    try {
      window.dispatchEvent(
        new CustomEvent("sl:consent", { detail: decision }),
      );
    } catch {
      // CustomEvent unsupported — the next page load picks up stored consent.
    }
  }

  if (consent === "granted") {
    return (
      <>
        <GaScripts />
        <Suspense fallback={null}>
          <PostHogPageview />
        </Suspense>
      </>
    );
  }
  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={t("title")}
      data-testid="consent-banner"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">{t("title")}</p>
          <p className="text-sm text-muted-foreground">{t("text")}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button
            variant="outline"
            size="lg"
            onClick={() => decide("denied")}
          >
            {t("decline")}
          </Button>
          <Button
            size="lg"
            className="bg-brand text-brand-foreground hover:bg-brand/90"
            onClick={() => decide("granted")}
          >
            {t("accept")}
          </Button>
        </div>
      </div>
    </div>
  );
}
