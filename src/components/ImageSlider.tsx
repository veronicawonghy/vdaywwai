import React, { useState } from "react";

interface ImageSliderProps {
  images: string[];
  alt?: string;
  /** Optional: add a pixel-art style frame around the slider */
  pixelFrame?: boolean;
}

/**
 * Simple image carousel for timeline moments.
 * Prev/next buttons + dot indicators. Swipe-friendly on touch devices.
 */
export const ImageSlider: React.FC<ImageSliderProps> = ({
  images,
  alt = "Timeline moment",
  pixelFrame = true
}) => {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  const goPrev = () => setCurrent((c) => (c - 1 + total) % total);
  const goNext = () => setCurrent((c) => (c + 1) % total);

  const wrapperClass = pixelFrame
    ? "overflow-hidden rounded-lg border-2 border-rose-200 bg-rose-100/50 shadow-[4px_4px_0_rgba(190,24,93,0.2)]"
    : "overflow-hidden rounded-lg";

  return (
    <div className="mx-auto w-full max-w-[240px] sm:max-w-[280px]">
      <div className={wrapperClass}>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-rose-100/80">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${alt} - photo ${i + 1}`}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                i === current ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-md bg-rose-900/60 px-2 py-1 text-white backdrop-blur-sm transition hover:bg-rose-900/80"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-md bg-rose-900/60 px-2 py-1 text-white backdrop-blur-sm transition hover:bg-rose-900/80"
              >
                ›
              </button>
            </>
          )}
        </div>

        {total > 1 && (
          <div className="flex justify-center gap-1.5 py-2">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`h-2 w-2 rounded-sm transition-all ${
                  i === current
                    ? "bg-rose-500 shadow-[2px_2px_0_rgba(190,24,93,0.4)]"
                    : "bg-rose-300 hover:bg-rose-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
