"use client";

import {
  type RelayTracker,
  type RelayTrackerConfig,
  destroy,
  getClient,
  init,
  pageview,
  track,
} from "@getdotrelay/tracker";
import { useEffect, useRef, useState } from "react";

export type RelayAnalyticsProps = Omit<RelayTrackerConfig, "sourceUrl">;

/**
 * Initializes Relay once on mount. Renders nothing.
 * Auto pageviews are driven by the tracker's history instrumentation, so this
 * works with Next.js App Router, TanStack Router, React Router, and friends.
 */
export function RelayAnalytics({
  websiteId,
  host,
  domains,
  respectDNT,
  autoTrack = true,
  autoWhatsApp,
  excludePaths,
}: RelayAnalyticsProps) {
  const configRef = useRef({
    websiteId,
    host,
    domains,
    respectDNT,
    autoTrack,
    autoWhatsApp,
    excludePaths,
  });
  configRef.current = {
    websiteId,
    host,
    domains,
    respectDNT,
    autoTrack,
    autoWhatsApp,
    excludePaths,
  };

  useEffect(() => {
    const config = configRef.current;
    if (!config.websiteId) return;
    init(config);
    // Intentionally no destroy() on unmount: analytics must survive component
    // churn (route transitions, StrictMode remounts). Call destroy() manually
    // in tests or when fully tearing down the page.
  }, []);

  return null;
}

/**
 * Access the tracker imperatively. All functions are stable and safe to call
 * before `<RelayAnalytics />` has mounted (they no-op).
 */
export function useRelay(): {
  track: typeof track;
  pageview: typeof pageview;
  client: RelayTracker | null;
  ready: boolean;
} {
  const [client, setClient] = useState<RelayTracker | null>(null);
  useEffect(() => {
    setClient(getClient());
  }, []);
  return { track, pageview, client, ready: client !== null };
}

export { destroy, init, pageview, track };
export type { RelayTracker, RelayTrackerConfig };

declare global {
  interface Window {
    relay?: RelayTracker;
  }
}
