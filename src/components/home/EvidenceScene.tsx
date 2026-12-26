"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const exchanges = [
  {
    q: "The payments API starts timing out at peak load. Where do you look first?",
    before: "I'd check whether the slow requests share a dependency. ",
    quote: "Last year ours all waited on one database connection pool",
    after: ", so adding servers only made it worse.",
    skill: "Problem solving",
    score: 5,
  },
  {
    q: "How did you keep the rest of the company informed?",
    before: "",
    quote: "I posted what we knew and didn't know every thirty minutes",
    after: ", even when nothing had changed.",
    skill: "Communication",
    score: 4,
  },
  {
    q: "What would you do differently next time?",
    before: "",
    quote: "I'd load-test the pool limit before launch",
    after: ". We had only tested the endpoint on its own.",
    skill: "Judgement",
    score: 4,
  },
];

export default function EvidenceScene() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);
    const all = <T extends HTMLElement>(s: string) => Array.from(el.querySelectorAll<T>(s));

    // Large screens: the stage holds still while quotes travel from transcript to scorecard.
    mm.add("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const stage = el.querySelector<HTMLElement>(".evidence-stage")!;
      const turns = all(".turn");
      const marks = all(".turn mark");
      const flyers = all(".flyer");
      const quotes = all(".score-quote");
      const fills = all(".score-fill");
      const values = all(".score-value");
      const at = (target: HTMLElement, axis: "left" | "top") => target.getBoundingClientRect()[axis] - stage.getBoundingClientRect()[axis];

      gsap.set(turns.slice(1), { opacity: 0.28 });
      gsap.set(marks, { backgroundSize: "0% 100%" });
      gsap.set([...quotes, ...values], { opacity: 0 });
      gsap.set(fills, { scaleX: 0 });
      gsap.set(".verdict", { opacity: 0, y: 16 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });

      exchanges.forEach((_, i) => {
        const start = i * 3;
        if (i) tl.to(turns[i], { opacity: 1, duration: 0.5 }, start);
        tl.to(marks[i], { backgroundSize: "100% 100%", duration: 0.9 }, start + 0.35)
          .set(flyers[i], { opacity: 1 }, start + 1.35)
          .fromTo(
            flyers[i],
            { x: () => at(marks[i], "left"), y: () => at(marks[i], "top"), rotation: 0 },
            { x: () => at(quotes[i], "left"), duration: 1, ease: "power2.inOut" },
            start + 1.35,
          )
          .to(flyers[i], { y: () => at(quotes[i], "top"), duration: 1, ease: "power1.inOut" }, start + 1.35)
          .to(flyers[i], { rotation: -2.5, duration: 0.5, repeat: 1, yoyo: true }, start + 1.35)
          .set(quotes[i], { opacity: 1 }, start + 2.35)
          .set(flyers[i], { opacity: 0 }, start + 2.36)
          .to(fills[i], { scaleX: 1, duration: 0.5, ease: "power2.out" }, start + 2.35)
          .to(values[i], { opacity: 1, duration: 0.3 }, start + 2.45);
      });
      tl.to(".verdict", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 9).to({}, { duration: 0.8 });
    });

    // Small screens: no pinning. Each phrase is marked as it is read.
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      all(".turn mark").forEach((mark) =>
        gsap.fromTo(mark, { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", ease: "none", scrollTrigger: { trigger: mark, start: "top 75%", end: "top 45%", scrub: true } }),
      );
      all(".score-fill").forEach((fill) =>
        gsap.from(fill, { scaleX: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: fill, start: "top 85%" } }),
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="sample-report" className="evidence" aria-labelledby="evidence-title">
      <div className="evidence-stage">
        <div className="wrap evidence-inner">
          <header className="evidence-head">
            <h2 id="evidence-title" className="h2">Every score comes with the sentence that earned it</h2>
            <p>A made-up example: backend engineer, one-hour technical interview.</p>
          </header>

          <div className="transcript">
            {exchanges.map((x) => (
              <div className="turn" key={x.skill}>
                <p className="turn-q"><span className="sr-only">Interviewer: </span>{x.q}</p>
                <p className="turn-a">
                  <span className="sr-only">Candidate: </span>
                  {x.before}<mark>{x.quote}</mark>{x.after}
                </p>
              </div>
            ))}
          </div>

          <div className="scorecard">
            <h3>Scorecard</h3>
            <dl>
              {exchanges.map((x) => (
                <div className="score" key={x.skill}>
                  <dt>{x.skill}</dt>
                  <dd className="score-value">{x.score} out of 5</dd>
                  <dd className="score-bar" aria-hidden="true">
                    <span className="score-fill" style={{ width: `${x.score * 20}%` }} />
                  </dd>
                  <dd className="score-quote">{x.quote}</dd>
                </div>
              ))}
            </dl>
            <p className="verdict"><strong>Recommendation: hire.</strong> Use your final round to go deeper on database design.</p>
          </div>
        </div>
        {exchanges.map((x) => (
          <span className="flyer" key={x.skill} aria-hidden="true">{x.quote}</span>
        ))}
      </div>
    </section>
  );
}
