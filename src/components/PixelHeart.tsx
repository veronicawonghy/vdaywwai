import React from "react";

export interface PixelHeartProps {
  /** Base "pixel" size in px for the heart shape. */
  size?: number;
  /** Main heart color. Any valid CSS color. */
  color?: string;
  /** When true, the heart gently beats using CSS keyframes. */
  animated?: boolean;
  /** Optional floating animation, useful for background hearts. */
  floating?: boolean;
  className?: string;
}

/**
 * Reusable pixel-style heart component.
 *
 * To tweak the animation globally, edit the `.pixel-heart--animated`
 * rules in `src/index.css` (duration, easing, scale, etc.).
 */
export const PixelHeart: React.FC<PixelHeartProps> = ({
  size = 6,
  color = "#fb7185",
  animated = false,
  floating = false,
  className = ""
}) => {
  const style: React.CSSProperties = {
    // These map to CSS variables used in `.pixel-heart` in index.css
    ["--pixel-size" as React.CSSProperties["--pixel-size"]]: `${size}px`,
    ["--pixel-color" as React.CSSProperties["--pixel-color"]]: color
  };

  const classes = [
    "pixel-heart",
    animated ? "pixel-heart--animated" : "",
    floating ? "pixel-heart--floating" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return <div aria-hidden="true" style={style} className={classes} />;
};

