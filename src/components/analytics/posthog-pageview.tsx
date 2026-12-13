"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

// Mounted only after consent. Never wrap the page in a provider after hydration.
export function PostHogPageview() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!POSTHOG_KEY) return;

    let cancelled = false;
    async function capture(key: string) {
      const { default: posthog } = await import("posthog-js");
      if (cancelled) return;

      if (!posthog.__loaded) {
        posthog.init(key, {
          api_host: POSTHOG_HOST,
          capture_pageview: false,
          capture_pageleave: true,
          person_profiles: "always",
          opt_out_capturing_by_default: true,
        });
        if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing();
        posthog.register({ site: "suslicketeam.com" });
        window.posthog ??= posthog;
      }

      const url = new URL(pathname, window.origin);
      url.search = searchParams.toString();
      posthog.capture("$pageview", { $current_url: url.href });
    }

    // Navigation can finish while the SDK is loading, or an ad blocker may block it.
    void capture(POSTHOG_KEY).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [pathname, searchParams]);

  return null;
}
