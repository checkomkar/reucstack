"use client";

import { useEffect, useRef, useState } from "react";

const candidates: { role: string; scores: [string, number][]; quote: string; verdict: string }[] = [
  { role: "Backend engineer", scores: [["Debugging", 5], ["Design", 4], ["Clarity", 4]], quote: "I'd load-test the pool limit", verdict: "Hire" },
  { role: "Product manager", scores: [["Priorities", 4], ["Insight", 5], ["Clarity", 5]], quote: "We cut it after nine user calls", verdict: "Strong hire" },
  { role: "Data analyst", scores: [["SQL", 5], ["Judgement", 3], ["Clarity", 4]], quote: "I checked the refund data first", verdict: "Hire" },
  { role: "Frontend engineer", scores: [["React", 3], ["Testing", 2], ["Clarity", 4]], quote: "I hadn't tested it on a phone", verdict: "Not yet" },
  { role: "Sales lead", scores: [["Discovery", 4], ["Coaching", 5], ["Forecasts", 4]], quote: "I told them we weren't a fit", verdict: "Hire" },
  { role: "DevOps engineer", scores: [["Kubernetes", 4], ["Incidents", 5], ["Clarity", 3]], quote: "Roll back first, then ask why", verdict: "Hire" },
];

// Three copies, moving by exactly one, make the loop seamless on very wide screens too.
const loop = [0, 1, 2].flatMap((copy) => candidates.map((c) => ({ ...c, key: `${copy}-${c.role}` })));

function Track({ scored }: { scored: boolean }) {
  return (
    <div className={`pipe-layer ${scored ? "is-scored" : "is-waiting"}`}>
      <ul className="pipe-track">
        {loop.map((c) => (
          <li key={c.key} className="pipe-card">
            <div className="pipe-head">
              <svg viewBox="0 0 24 24" width="30" height="30">
                <circle cx="12" cy="8.5" r="4.5" fill="currentColor" />
                <path d="M3 23c0-5.5 4-8.5 9-8.5s9 3 9 8.5" fill="currentColor" />
              </svg>
              <b>{c.role}</b>
            </div>
            {c.scores.map(([skill, n]) => (
              <div className="pipe-row" key={skill}>
                <span>{skill}</span>
                <i>{scored && <i style={{ width: `${n * 20}%` }} />}</i>
                <span>{scored ? n : ""}</span>
              </div>
            ))}
            <div className="pipe-foot">
              {scored ? <><q>{c.quote}</q><b>{c.verdict}</b></> : <span>Waiting for interview</span>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Candidates go in, scored reports come out. Two identical tracks move together: one shows waiting
 * candidates left of the line, the other shows reports right of it, so each card changes as it crosses.
 */
export default function Pipeline() {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (ref.current) watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`pipe ${paused || !visible ? "is-paused" : ""}`} data-nosnippet>
      <div className="pipe-stage" aria-hidden="true">
        <Track scored={false} />
        <Track scored />
        <span className="pipe-gate" />
      </div>
      <figcaption className="wrap pipe-caption">
        <span>Your candidates</span>
        <strong>Our interview</strong>
        <span>Your scored reports</span>
      </figcaption>
      <button type="button" className="pipe-pause" onClick={() => setPaused(!paused)}>
        {paused ? "Play animation" : "Pause animation"}
      </button>
    </figure>
  );
}
