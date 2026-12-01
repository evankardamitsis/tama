import type { ReactNode } from "react";

/* Static class names, so Tailwind sees them. */
const SHAPES = {
  "9/16": "aspect-[9/16]",
  "4/5": "aspect-[4/5]",
} as const;
const LG_SHAPES = {
  "9/16": "lg:aspect-[9/16]",
  "4/5": "lg:aspect-[4/5]",
} as const;

/**
 * A media box exactly as tall as the text beside it, from lg up.
 *
 * The column it sits in must be `lg:relative` and stretch to the text (the
 * default for a flex row). The box is taken out of the flow at lg, so the
 * text alone sets the height, and the box fills it:
 *
 * - with `shape`, the box keeps that shape (a vertical film stays 9:16) and
 *   its width follows from the height, against the column's right edge
 *   (never wider than the column: past that the film is trimmed at the top
 *   and bottom rather than run into the text);
 * - without, it fills the whole column (a slideshow).
 *
 * Below lg there is no text beside it, so it keeps `shape` (or 4:5).
 * `lgShape` gives the box a different shape beside the text, e.g. a
 * vertical film shown 4:5 on desktop so it sits larger next to the copy.
 */
export function MatchText({
  children,
  shape,
  lgShape,
  className = "",
}: {
  children: ReactNode;
  shape?: keyof typeof SHAPES;
  lgShape?: keyof typeof LG_SHAPES;
  className?: string;
}) {
  const cls = shape
    ? `${SHAPES[shape]} ${lgShape ? LG_SHAPES[lgShape] : ""} mx-auto w-full max-w-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:w-auto lg:max-w-full`
    : "aspect-[4/5] w-full lg:absolute lg:inset-0 lg:aspect-auto";
  return <div className={`${cls} ${className}`}>{children}</div>;
}
