"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { analyticsConfigured, clarityId, consentKey, gaId, openConsentEvent } from "@/lib/analytics";

type Consent = "granted" | "denied";

const read = (): Consent | null => {
  try {
    const value = localStorage.getItem(consentKey);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
};

/** Google Analytics and Microsoft Clarity. Neither loads, or sets a cookie, until the visitor agrees. */
export default function Tracking() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!analyticsConfigured) return;
    const saved = read();
    setConsent(saved);
    setAsking(saved === null);
    const open = () => setAsking(true);
    window.addEventListener(openConsentEvent, open);
    return () => window.removeEventListener(openConsentEvent, open);
  }, []);

  const choose = (next: Consent) => {
    try {
      localStorage.setItem(consentKey, next);
    } catch {
      // Storage is blocked: the choice lasts for this page only.
    }
    setAsking(false);
    if (consent === "granted" && next === "denied") {
      // Scripts already running can only be removed by loading the page again without them.
      window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      const parts = location.hostname.split(".");
      const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
      for (const cookie of document.cookie.split("; ")) {
        const name = cookie.split("=")[0];
        if (/^(_ga|_clck|_clsk)/.test(name)) domains.forEach((d) => (document.cookie = `${name}=; max-age=0; path=/${d}`));
      }
      location.reload();
      return;
    }
    setConsent(next);
  };

  if (!analyticsConfigured) return null;

  return (
    <>
      {consent === "granted" && gaId && (
        <>
          <Script id="ga-init">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
          </Script>
          <Script id="ga" src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} />
        </>
      )}
      {consent === "granted" && clarityId && (
        <>
          <Script id="clarity-init">
            {`window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});`}
          </Script>
          <Script id="clarity" src={`https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`} />
        </>
      )}
      {asking && (
        <section className="consent" aria-label="Analytics cookies">
          <p>
            Can we use analytics cookies? {gaId && clarityId ? "Google Analytics and Microsoft Clarity show" : gaId ? "Google Analytics shows" : "Microsoft Clarity shows"} us
            which pages people use and where they get stuck.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary btn-small" onClick={() => choose("granted")}>Allow</button>
            <button type="button" className="btn btn-line btn-small" onClick={() => choose("denied")}>Decline</button>
          </div>
        </section>
      )}
    </>
  );
}
