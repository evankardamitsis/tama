import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import type { PressItem } from "@/content/types";

/**
 * A logo's height for an even optical weight: a long wordmark sits lower,
 * a stacked or square mark taller, so each covers about the same area.
 * In units of the slot height; a 4:1 wordmark is 1.
 */
export const weight = (w: number, h: number) => Math.min(1.9, Math.max(0.8, Math.sqrt(4 / (w / h))));

/**
 * "As Seen In" — one balanced row of logos on desktop, a neat grid on
 * mobile. Logos are supplied in black and sized to a common optical
 * weight, dimmed until hovered.
 */
export function Press({ heading, items, className = "" }: { heading: string; items: PressItem[]; className?: string }) {
  if (!items.length) return null;
  return (
    <section id="press" className={`page-container scroll-mt-[54px] ${className}`}>
      <Reveal>
        <h2 className="t-eyebrow">{heading}</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <ul className="mt-[28px] grid grid-cols-2 items-center gap-x-[32px] gap-y-[34px] sm:grid-cols-3 lg:mt-[44px] lg:flex lg:flex-nowrap lg:justify-between lg:gap-x-[24px]">
          {items.map((p) => (
            <li key={p.name} className="flex items-center justify-center">
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.name} — read the article`}
                className="flex h-[52px] w-full items-center justify-center opacity-60 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-100 lg:h-[60px] lg:w-auto"
              >
                <Image
                  src={p.logo.src}
                  alt={p.name}
                  width={p.logo.width}
                  height={p.logo.height}
                  style={{ height: `calc(var(--press-slot) * ${weight(p.logo.width, p.logo.height).toFixed(3)})` }}
                  className="w-auto max-w-[140px] object-contain [--press-slot:24px] lg:max-w-[160px] lg:[--press-slot:28px]"
                />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="mt-[34px] flex justify-center lg:mt-[48px]">
        <Button href="/press" variant="outline">
          Read the Articles
        </Button>
      </Reveal>
    </section>
  );
}
