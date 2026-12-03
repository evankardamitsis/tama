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
 * cards stack: a wide crop of the photo in a thinner frame, the title
 * and arrow on one line beneath it.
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
                className="aspect-[16/9] w-full sm:aspect-[4/5]"
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw"
              />
              <div className="flex items-center justify-between py-[10px] text-white sm:flex-col sm:items-start sm:justify-start sm:gap-[10px] sm:py-[14px]">
                <p className="t-h2 max-sm:text-[18px]">{c.title}</p>
                <Arrow className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[6px]" />
              </div>
            </>
          );
          const cls = "group block bg-bark p-[8px] pb-0 sm:p-[14px] sm:pb-0";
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
