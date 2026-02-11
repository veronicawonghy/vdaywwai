import React from "react";
import { PixelHeart } from "./PixelHeart";

interface HeroSectionProps {
  onScrollHintClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollHintClick }) => {
  return (
    <header className="relative overflow-hidden">
      {/* Floating background hearts - kept away from center text */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        <div className="absolute left-4 top-4">
          <PixelHeart size={4} color="#f97373" animated floating />
        </div>
        <div className="absolute right-4 top-4">
          <PixelHeart size={5} color="#fb7185" animated floating />
        </div>
        <div className="absolute bottom-8 left-8">
          <PixelHeart size={3} color="#f97373" animated floating />
        </div>
        <div className="absolute bottom-8 right-8">
          <PixelHeart size={3} color="#fb7185" animated floating />
        </div>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-24">
        <p className="mb-4 rounded-full bg-rose-50/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-rose-500 shadow-pixel-soft">
          For my favourite human
        </p>

        <div className="mb-4 flex items-center justify-center gap-3">
          <h1 className="font-display text-lg uppercase tracking-[0.2em] text-rose-500 sm:text-xl">
            Our Little Story
          </h1>
          <PixelHeart size={5} animated />
        </div>

        <p className="max-w-xl text-sm text-rose-700 sm:text-base">
          A tiny, cozy timeline of us so far — little moments, big feelings, and
          all the pixels in between.
        </p>

        {onScrollHintClick && (
          <button
            onClick={onScrollHintClick}
            className="mt-8 inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-rose-50/80 px-4 py-2 text-xs font-semibold text-rose-600 shadow-pixel-soft transition hover:-translate-y-0.5 hover:bg-rose-100 active:translate-y-0"
          >
            <span>Scroll to our story</span>
            <span className="animate-bounce text-lg">↓</span>
          </button>
        )}
      </div>
    </header>
  );
};

