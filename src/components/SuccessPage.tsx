import React, { useEffect, useRef } from "react";
import { PixelHeart } from "./PixelHeart";

/**
 * Full-screen success page with fireworks, shown after saying Yes.
 * Edit the message and CTA below.
 */
export const SuccessPage: React.FC = () => {
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    const runConfetti = async () => {
      const confetti = (await import("canvas-confetti")).default;
      const colors = ["#fb7185", "#f97373", "#f472b6", "#fda4af", "#fecdd3"];

      const firework = (x: number, y: number) => {
        confetti({
          particleCount: 80,
          spread: 100,
          origin: { x, y },
          colors,
          ticks: 100,
          gravity: 0.8,
          scalar: 1.2
        });
      };

      firework(0.5, 0.5);
      setTimeout(() => firework(0.3, 0.6), 200);
      setTimeout(() => firework(0.7, 0.4), 400);
      setTimeout(() => firework(0.2, 0.5), 800);
      setTimeout(() => firework(0.8, 0.6), 1000);
    };

    runConfetti();
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-rose-950 via-rose-900 to-rose-950 px-4">
      <div className="relative z-10 mx-auto max-w-lg text-center">
        <div className="mb-6 flex justify-center">
          <PixelHeart size={9} animated />
        </div>
        <h1 className="mb-4 font-display text-base uppercase tracking-[0.3em] text-rose-200 sm:text-lg">
          You said yes
        </h1>
        <p className="mb-6 text-sm leading-relaxed text-rose-300 sm:text-base">
          Here is where I&apos;ll write you something very sappy and specific
          and all about you.
          {/* Replace this paragraph with your own heartfelt final message. */}
        </p>
        {/* <button
          className="inline-flex items-center gap-2 rounded-md border border-rose-400 bg-rose-600 px-4 py-2 text-sm font-semibold text-rose-50 shadow-pixel-soft transition hover:-translate-y-0.5 hover:bg-rose-500 active:translate-y-0"
          onClick={() => {
            // Add your Valentine's date plan link here
          }}
        >
          See our Valentine&apos;s date plan
        </button> */}
      </div>
    </div>
  );
};
