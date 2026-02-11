import React from "react";
import { useInView } from "../hooks/useInView";
import { ImageSlider } from "./ImageSlider";

export interface TimelineEntry {
  date: string;
  title: string;
  description: string;
  /** Array of image URLs for this moment. Put your photos in public/images/ and use paths like "/images/moment1.jpg" */
  images?: string[];
}

interface TimelineItemProps {
  item: TimelineEntry;
  index: number;
  /** When set, shows a "CLICK ME" button that opens the Valentine modal. */
  onValentineClick?: () => void;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  item,
  index,
  onValentineClick
}) => {
  const [ref, inView] = useInView<HTMLDivElement>({
    rootMargin: "-10% 0px",
    threshold: 0.15
  });

  const hasImages = item.images && item.images.length > 0;

  return (
    <div
      ref={ref}
      className={[
        "relative mb-10 flex items-start gap-4 sm:gap-6",
        inView
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6",
        "transition-all duration-700"
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Timeline dot */}
      <div className="relative flex flex-col items-center">
        <div className="h-3 w-3 rounded-sm bg-rose-400 shadow-[2px_2px_0_rgba(190,24,93,0.6)]" />
        {/* Connecting line */}
        <div className="mt-1 h-full w-px flex-1 bg-gradient-to-b from-rose-300 via-rose-200 to-transparent" />
      </div>

      {/* Card */}
      <article className="w-full rounded-lg border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-800 shadow-pixel-soft sm:px-5 sm:py-4">
        <p className="mb-1 text-[0.7rem] uppercase tracking-[0.18em] text-rose-400">
          {item.date}
        </p>
        <h3 className="mb-2 text-sm font-semibold text-rose-700 sm:text-base">
          {item.title}
        </h3>
        {hasImages && (
          <div className="mb-3">
            <ImageSlider images={item.images!} alt={item.title} />
          </div>
        )}
        <p className="text-xs leading-relaxed text-rose-700 sm:text-sm">
          {item.description}
        </p>
        <p className="mt-2 text-[0.65rem] text-rose-300">
          #{index + 1} of our little moments
        </p>
        {onValentineClick && (
          <button
            type="button"
            onClick={onValentineClick}
            className="mt-4 w-full rounded-md border-2 border-dashed border-rose-400 bg-rose-100/80 px-4 py-3 text-sm font-bold uppercase tracking-wider text-rose-600 shadow-pixel-soft transition hover:-translate-y-0.5 hover:bg-rose-200/80 active:translate-y-0"
          >
            CLICK HERE
          </button>
        )}
      </article>
    </div>
  );
};

