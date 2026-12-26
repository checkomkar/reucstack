"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { comparison, formatPrice, plans, type Currency } from "@/lib/site";

export default function Plans() {
  const [currency, setCurrency] = useState<Currency>("USD");

  // The time zone is a good enough hint, and needs no location lookup by a third party.
  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone === "Asia/Kolkata" || zone === "Asia/Calcutta") setCurrency("INR");
  }, []);

  return (
    <>
      <section className="section" aria-labelledby="plans-title">
        <div className="wrap">
          <div className="plans-head">
            <h2 id="plans-title" className="h2">Price per interview</h2>
            <div className="currency" role="group" aria-label="Currency">
              {(["USD", "INR"] as const).map((c) => (
                <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)}>
                  {c === "USD" ? "US dollars" : "Indian rupees"}
                </button>
              ))}
            </div>
          </div>
          <div className="plans">
            {plans.map((p) => (
              <article key={p.name} className="plan">
                <h3>{p.name}</h3>
                <p className="plan-price">{formatPrice(p, currency)}</p>
                <p className="plan-fit">{p.fit}</p>
                <ul className="ticks">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <Link href="/contact" className="btn btn-line">Start with {p.name}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="compare-title">
        <div className="wrap">
          <h2 id="compare-title" className="h2">Compare the plans</h2>
          <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="compare-title">
            <table>
              <thead>
                <tr>
                  <th scope="col">What you get</th>
                  {plans.map((p) => <th scope="col" key={p.name}>{p.name}<span>{formatPrice(p, currency)}</span></th>)}
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((c, i) => <td key={i} className={c === "No" ? "is-no" : undefined}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
