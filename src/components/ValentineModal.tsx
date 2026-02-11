import React from "react";
import { PixelHeart } from "./PixelHeart";

interface ValentineModalProps {
  open: boolean;
  onYes: () => void;
  onSecondaryYes?: () => void;
}

/**
 * Scroll-triggered Valentine question modal.
 *
 * To change the question text or subtext, edit the strings in this component.
 */
export const ValentineModal: React.FC<ValentineModalProps> = ({
  open,
  onYes,
  onSecondaryYes
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-rose-900/60 backdrop-blur-sm"
      aria-modal="true"
      role="dialog"
    >
      <div className="mx-4 max-w-md rounded-lg border border-rose-200/90 bg-rose-50/95 px-5 py-5 text-center text-rose-900 shadow-pixel-soft sm:px-7 sm:py-7">
        <div className="mb-4 flex items-center justify-center gap-3">
          <h2 className="font-display text-xs uppercase tracking-[0.26em] text-rose-500 sm:text-sm">
            Will you be my Valentine?
          </h2>
          <PixelHeart size={6} animated />
        </div>
        <p className="mb-5 text-xs leading-relaxed text-rose-700 sm:text-sm">
          I like us, a whole lot. Stay my favourite Valentine?
          {/* Replace this line with your own sweet message. */}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={onYes}
            className="inline-flex flex-1 items-center justify-center rounded-md border border-rose-400 bg-rose-500 px-4 py-2 text-xs font-semibold text-rose-50 shadow-pixel-soft transition hover:-translate-y-0.5 hover:bg-rose-600 active:translate-y-0 sm:flex-none sm:px-5 sm:text-sm"
          >
            Yes 💘
          </button>
          <button
            onClick={onSecondaryYes ?? onYes}
            className="inline-flex flex-1 items-center justify-center rounded-md border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-600 shadow-pixel-soft transition hover:-translate-y-0.5 hover:bg-rose-100 active:translate-y-0 sm:flex-none sm:px-5 sm:text-sm"
          >
            Obviously yes
          </button>
        </div>
      </div>
    </div>
  );
};
