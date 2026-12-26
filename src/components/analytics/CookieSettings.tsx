"use client";

import { analyticsConfigured, openConsentEvent } from "@/lib/analytics";

export default function CookieSettings() {
  if (!analyticsConfigured) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(openConsentEvent))}>Cookie settings</button>
  );
}
