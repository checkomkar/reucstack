"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Site-wide scroll behaviour. Pages opt in with data attributes, so they can stay server components:
 *   data-parallax="0.2"  drifts against the scroll (negative values move the other way)
 *   data-fill            text gains full strength word by word while it is read
 *   data-draw            a line draws itself (scaleX, or scaleY with data-draw="y")
 *   data-recede          a stacked panel shrinks slightly as the next one covers it
 * Everything is fully visible without JavaScript or with reduced motion.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -88 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.15;
        const inHero = !!el.closest("[data-hero]");
        gsap.fromTo(
          el,
          { y: inHero ? 0 : () => speed * window.innerHeight * 0.5 },
          {
            y: () => -speed * window.innerHeight * (inHero ? 1 : 0.5),
            ease: "none",
            scrollTrigger: {
              trigger: inHero ? el.closest("[data-hero]") : el.parentElement,
              start: inHero ? "top top" : "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-fill]").forEach((el) => {
        SplitText.create(el, {
          type: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.22 },
              { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: true } },
            ),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        const axis = el.dataset.draw === "y" ? "scaleY" : "scaleX";
        gsap.fromTo(el, { [axis]: 0 }, { [axis]: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 72%", end: "bottom 55%", scrub: true } });
      });
    });

    // Matches the media query that makes .stack panels sticky in globals.css.
    mm.add("(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-recede]").forEach((el) => {
        const next = el.nextElementSibling;
        if (next) gsap.to(el, { scale: 0.93, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 90px", scrub: true } });
      });
    });

    // Web fonts change line breaks, so measure again once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, [pathname]);

  return null;
}
