"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { PHOTO, Reveal } from "@/components/motion/Reveal";
import { Lightbox } from "./Lightbox";
import { VideoTile } from "./VideoTile";
import type { GalleryItem } from "@/content/types";

/* ----------------------------- helpers --------------------------------- */

function ratio(item: GalleryItem) {
  const a = item.type === "image" ? item.image : item.video.poster;
  return a.width / a.height;
}

/**
 * Masonry that reads left to right, row by row, in the same order as the
 * lightbox. Each item goes into the column that is currently shortest
 * (CSS columns would fill the first column top to bottom instead).
 */
function masonry(items: GalleryItem[], count: number) {
  const cols = Array.from({ length: count }, () => ({ h: 0, items: [] as number[] }));
  items.forEach((it, i) => {
    const col = cols.reduce((min, c) => (c.h < min.h - 0.01 ? c : min), cols[0]);
    col.items.push(i);
    col.h += 1 / ratio(it);
  });
  return cols.map((c) => c.items);
}

/* ------------------------------ Image tile ------------------------------ */

function ImageTile({ item, onOpen }: { item: Extract<GalleryItem, { type: "image" }>; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="img-zoom relative block w-full overflow-hidden bg-bark/[0.06] text-left"
      style={{ aspectRatio: ratio(item) }}
      aria-label={item.caption ?? item.image.alt}
    >
      <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
    </button>
  );
}

/* -------------------------------- Grid ---------------------------------- */

/** Items shown in each section on phones and tablets before "Show all". */
const COMPACT = 8;

/**
 * Masonry columns in lightbox order; images zoom on hover, videos autoplay on hover.
 * Below lg each section starts short, so the Sense of Place section is a few
 * swipes away rather than a long scroll; the lightbox always has everything.
 */
export function GalleryGrid({ items, featured }: { items: GalleryItem[]; featured?: GalleryItem }) {
  const [expanded, setExpanded] = useState(false);
  const compact = !expanded && items.length > COMPACT + 2;
  const all = featured ? [featured, ...items] : items;
  const offset = featured ? 1 : 0;
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: 1 | -1) => setOpen((i) => (i === null ? null : (i + d + all.length) % all.length)),
    [all.length],
  );

  return (
    <>
      {featured && (
        <Reveal className="mb-[12px] sm:mb-[20px]">
          {featured.type === "image" ? (
            <ImageTile item={featured} onOpen={() => setOpen(0)} />
          ) : (
            <VideoTile item={featured} onOpen={() => setOpen(0)} sizes="100vw" />
          )}
        </Reveal>
      )}
      {/* Two columns below lg, three from lg. Only one layout is displayed;
          the hidden one's images are lazy, so they never load. */}
      {([2, 3] as const).map((count) => (
        <div key={count} className={`gap-[12px] sm:gap-[20px] ${count === 2 ? "flex lg:hidden" : "hidden lg:flex"}`}>
          {masonry(count === 2 && compact ? items.slice(0, COMPACT) : items, count).map((col, c) => (
            <div key={c} className="flex min-w-0 flex-1 flex-col gap-[12px] sm:gap-[20px]">
              {col.map((i) => {
                const item = items[i];
                return (
                  // Tiles settle in just before they scroll into view, quickly,
                  // so a fast scroll through the grid never shows empty space.
                  <Reveal key={i} {...PHOTO}>
                    {item.type === "image" ? (
                      <ImageTile item={item} onOpen={() => setOpen(i + offset)} />
                    ) : (
                      <VideoTile item={item} onOpen={() => setOpen(i + offset)} />
                    )}
                  </Reveal>
                );
              })}
            </div>
          ))}
        </div>
      ))}
      {compact && (
        <div className="mt-[24px] flex justify-center lg:hidden">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex h-[44px] items-center rounded-[32px] border border-bark px-[22px] font-angie text-[16px] text-bark transition-colors duration-500 hover:bg-bark hover:text-white"
          >
            Show all {all.length}
          </button>
        </div>
      )}
      <Lightbox items={all} index={open} onClose={close} onStep={step} />
    </>
  );
}
