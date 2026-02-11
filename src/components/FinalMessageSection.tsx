import React from "react";
import { PixelHeart } from "./PixelHeart";

interface FinalMessageSectionProps {
  innerRef?: React.Ref<HTMLDivElement>;
}

/**
 * Final "yes" section that appears after the Valentine modal is accepted.
 *
 * To change the final message text or CTA, edit the strings below.
 */
export const FinalMessageSection: React.FC<FinalMessageSectionProps> = ({
  innerRef
}) => {
  return (
    <section
      ref={innerRef}
      className="mx-auto max-w-3xl px-4 pb-24 pt-8 text-center sm:px-6 sm:pt-10"
    >
      <div className="inline-flex flex-col items-center rounded-lg border border-rose-200/80 bg-rose-50/90 px-6 py-6 shadow-pixel-soft sm:px-8 sm:py-8">
        <PixelHeart size={9} animated className="mb-4" />
        <h2 className="mb-3 font-display text-xs uppercase tracking-[0.26em] text-rose-500 sm:text-sm">
          You said yes
        </h2>
        <p className="max-w-md text-xs leading-relaxed text-rose-800 sm:text-sm">
          Here is where I&apos;ll write you something very sappy and specific
          and all about you.
          {/* Replace this paragraph with your own heartfelt final message. */}
        </p>

        <button
          className="mt-5 inline-flex items-center gap-2 rounded-md border border-rose-300 bg-rose-100 px-4 py-2 text-xs font-semibold text-rose-700 shadow-pixel-soft transition hover:-translate-y-0.5 hover:bg-rose-200 active:translate-y-0 sm:text-sm"
          onClick={() => {
            // You can turn this into a real link or route later.
            // For now it's just a cute placeholder interaction.
          }}
        >
          See our Valentine&apos;s date plan
        </button>
      </div>
    </section>
  );
};

