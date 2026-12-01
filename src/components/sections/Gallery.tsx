"use client";

import { useCallback, useState } from "react";
import { Picture, coverFallback } from "@/components/ui/Picture";
import { Lightbox } from "./Lightbox";
import { VideoTile } from "./VideoTile";
import type { GalleryItem, Link } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { PHOTO, Reveal } from "@/components/motion/Reveal";

/* Figma "GALLERY" collage, px within a 1280 × 1585 box (x 80, y 2624).
   Slot shapes, in order — content should be ordered to match, or portraits
   end up cropped to ribbons in the wide slots:
     0 landscape 1.50 · 1 portrait 0.71 · 2 portrait 0.67 · 3 portrait 0.68
     4 near-square 1.14 · 5 landscape 1.44 · 6 landscape 1.52
   Items 7+ appear on the phone layout only. */
const CANVAS = { w: 1280, h: 1585 };
const RECTS = [
  { x: 0, y: 0, w: 737, h: 492 },
  { x: 758, y: 0, w: 522, h: 738 },
  { x: 0, y: 518, w: 354, h: 530 },
  { x: 378, y: 518, w: 358, h: 530 },
  { x: 758, y: 767, w: 520, h: 458 },
  { x: 0, y: 1073, w: 738, h: 512 },
  { x: 758, y: 1240, w: 522, h: 344 },
];

const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(4)}%`;

type CollageContent = { eyebrow: string; heading: string; items: GalleryItem[]; cta: Link };

/**
 * `phoneLimit` keeps the phone grid short: the first few items, then the
 * button through to the full gallery (the desktop collage is unaffected).
 */
export function Gallery({ gallery, id = "gallery", phoneLimit }: { gallery: CollageContent; id?: string; phoneLimit?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const items: GalleryItem[] = gallery.items.map((it) => (it.type === "image" ? { ...it, image: coverFallback(it.image) } : it));
  const step = useCallback(
    (d: 1 | -1) => setOpen((i) => (i === null ? null : (i + d + items.length) % items.length)),
    [items.length],
  );

  return (
    <section id={id} className="page-container scroll-mt-[54px]">
      <Reveal className="flex flex-col gap-[8px]">
        <p className="t-eyebrow">{gallery.eyebrow}</p>
        <h2 className="t-h2">{gallery.heading}</h2>
      </Reveal>

      {/* Desktop collage — proportional to the design canvas */}
      <div className="relative mt-[31px] hidden w-full md:block" style={{ paddingBottom: pct(CANVAS.h, CANVAS.w) }}>
        {gallery.items.slice(0, RECTS.length).map((it, i) => {
          const r = RECTS[i];
          const key = it.type === "image" ? it.image.src : it.video.src;
          return (
            <Reveal
              key={key}
              {...PHOTO}
              className="absolute"
              style={{
                left: pct(r.x, CANVAS.w),
                top: pct(r.y, CANVAS.h),
                width: pct(r.w, CANVAS.w),
                height: pct(r.h, CANVAS.h),
              }}
            >
              {it.type === "image" ? (
                <button type="button" onClick={() => setOpen(i)} aria-label={it.image.alt} className="block h-full w-full">
                  <Picture image={it.image} zoom className="h-full w-full" sizes="(min-width: 1440px) 740px, 55vw" />
                </button>
              ) : (
                <VideoTile item={it} fill onOpen={() => setOpen(i)} sizes="(min-width: 1440px) 740px, 55vw" />
              )}
            </Reveal>
          );
        })}
      </div>

      {/* Phones: two columns, but a landscape photo takes the full width
          rather than being cropped to a portrait tile. */}
      <div className="mt-[31px] grid grid-cols-2 gap-[12px] md:hidden">
        {gallery.items.slice(0, phoneLimit).map((it, i) => {
          const wide = it.type === "image" && it.image.width > it.image.height;
          const key = it.type === "image" ? it.image.src : it.video.src;
          return (
            <Reveal key={key} {...PHOTO} className={wide ? "col-span-2" : ""}>
              {it.type === "image" ? (
                <button type="button" onClick={() => setOpen(i)} aria-label={it.image.alt} className="block w-full">
                  <Picture
                    image={coverFallback(it.image)}
                    zoom
                    className={wide ? "aspect-[3/2] w-full" : "aspect-[3/4] w-full"}
                    sizes={wide ? "100vw" : "50vw"}
                  />
                </button>
              ) : (
                <div className="aspect-[3/4] w-full">
                  <VideoTile item={it} fill onOpen={() => setOpen(i)} sizes="50vw" />
                </div>
              )}
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-[24px] lg:mt-[49px] flex justify-center">
        <Button href={gallery.cta.href} variant="outline" className="md:translate-x-[11px]">
          {gallery.cta.label}
        </Button>
      </Reveal>
      <Lightbox items={items} index={open} onClose={close} onStep={step} />
    </section>
  );
}
