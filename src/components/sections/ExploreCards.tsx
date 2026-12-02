import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { Arrow } from "@/components/ui/ArrowLink";
import { PHOTO, Reveal } from "@/components/motion/Reveal";
import type { ExploreCard, ExploreCardKey } from "@/content/types";

type Props = {
  heading: string;
  cards: ExploreCard[];
  /** Page currently shown — rendered as a static card, not a link. */
  current?: ExploreCardKey;
  className?: string;
};

/**
 * EXPLORE — four cards in the Services brown. The frame is deliberately
 * thin so the photography carries the card; the label sits on the brown
 * beneath it with an arrow in place of "Discover more". On phones the
 * cards stack, each with a wide crop of its photo.
 */
export function ExploreCards({ heading, cards, current, className = "" }: Props) {
  return (
    <section id="explore" className={`page-container scroll-mt-[54px] ${className}`}>
      <Reveal>
        <p className="t-eyebrow">{heading}</p>
      </Reveal>
      <div className="mt-[24px] flex flex-col gap-[8px] sm:grid sm:grid-cols-2 sm:gap-[20px] lg:grid-cols-4">
        {cards.map((c) => {
          const inner = (
            <>
              <Picture
                image={c.image}
                zoom
                className="aspect-[3/1] w-full sm:aspect-[4/5]"
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw"
              />
              <div className="flex flex-col items-start gap-[10px] pb-[14px] pt-[14px] text-white">
                <p className="t-h2">{c.title}</p>
                <Arrow className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[6px]" />
              </div>
            </>
          );
          const cls = "group block bg-bark p-[14px] pb-0";
          return (
            <Reveal key={c.key} {...PHOTO}>
              {c.key === current ? (
                <div className={cls} aria-current="page">
                  {inner}
                </div>
              ) : (
                <Link href={c.href} className={cls}>
                  {inner}
                </Link>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
