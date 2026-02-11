import React from "react";
import { TimelineEntry, TimelineItem } from "./TimelineItem";

interface TimelineProps {
  items: TimelineEntry[];
  /** Called when the user clicks "CLICK ME" on the last event. */
  onReachEnd?: () => void;
}

export const Timeline: React.FC<TimelineProps> = ({ items, onReachEnd }) => {
  const lastIndex = items.length - 1;

  return (
    <section
      aria-label="Relationship timeline"
      className="relative mx-auto mt-6 max-w-3xl px-4 pb-20 pt-4 sm:px-6 sm:pt-6"
    >
      <div className="mb-6 text-left sm:text-center">
        <h2 className="font-display text-xs uppercase tracking-[0.28em] text-rose-500 sm:text-sm">
          Our Timeline
        </h2>
        <p className="mt-2 text-xs text-rose-700 sm:text-sm">
          Little highlights I love remembering with you. {/* You can reword this intro text here. */}
        </p>
      </div>

      <div className="relative">
        {/* Vertical center line */}
        <div className="pointer-events-none absolute left-[7px] top-0 h-full w-px bg-gradient-to-b from-rose-200 via-rose-100 to-transparent sm:left-[9px]" />

        <div className="relative pl-6 sm:pl-8">
          {items.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
              index={index}
              onValentineClick={index === lastIndex ? onReachEnd : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

