"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AnimatedBox() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (boxRef.current) {
      // Create a continuous floating animation
      gsap.to(boxRef.current, {
        y: -20,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Add a subtle rotation
      gsap.to(boxRef.current, {
        rotation: 360,
        duration: 8,
        ease: "none",
        repeat: -1,
      });
    }
  }, []);

  return (
    <div className="flex items-center justify-center h-64">
      <div
        ref={boxRef}
        className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg"
      />
    </div>
  );
}
