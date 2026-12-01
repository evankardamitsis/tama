import { Hero } from "@/components/sections/Hero";
import { Carousel } from "@/components/sections/Carousel";
import { HoverVideo } from "@/components/sections/HoverVideo";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ButtonRow } from "@/components/ui/ButtonRow";
import { MatchText } from "@/components/ui/MatchText";
import { Picture } from "@/components/ui/Picture";
import { Rule } from "@/components/ui/Rule";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Paragraphs } from "@/components/ui/Text";
import type { DayPage, GalleryItem, Link } from "@/content/types";

const SIZES = "(min-width: 1024px) 576px, 100vw";

/** A section's visuals, filling a box as tall as its text: one item, or a slideshow. */
function Visuals({ items }: { items: GalleryItem[] }) {
  if (items.length > 1) {
    return (
      <MatchText>
        <Carousel items={items} perView={1} dots={false} fill />
      </MatchText>
    );
  }
  const item = items[0];
  if (item.type === "video") {
    return (
      <MatchText shape="9/16" lgShape="4/5">
        <HoverVideo item={item} sizes={SIZES} />
      </MatchText>
    );
  }
  return (
    <MatchText>
      <Picture image={item.image} zoom className="h-full w-full" sizes={SIZES} />
    </MatchText>
  );
}

/**
 * Pool & Beach, Dining and Wellness share one layout. The intro text sits
 * beside its film, or, with no film, beside the photographs as a slideshow;
 * either way the visual is only as tall as the text.
 */
export function DayPageView({ page, back }: { page: DayPage; back?: Link }) {
  const carousel = page.carousel ?? [];
  const introVisuals = page.introMedia ? [page.introMedia] : carousel;

  return (
    <main>
      <Hero hero={page.hero} />

      {/* INTRO */}
      <section className="page-container mt-[28px] lg:mt-[56px] flex flex-col gap-8 lg:flex-row lg:gap-0">
        <Reveal className="w-full lg:w-[49.2%]">
          <SectionHeading as="h1" eyebrow={page.intro.eyebrow} heading={page.intro.heading} />
          <Paragraphs items={page.intro.paragraphs ?? []} className="mt-[13px]" />
        </Reveal>
        {introVisuals.length > 0 && (
          <Reveal delay={0.15} className="w-full lg:relative lg:ml-auto lg:w-[45%]">
            <Visuals items={introVisuals} />
          </Reveal>
        )}
      </section>

      {/* With a film beside the intro, the photographs follow as a strip. */}
      {page.introMedia && carousel.length > 0 && (
        <>
          <Rule className="mt-[26px] lg:mt-[52px]" />
          <section className="page-container mt-[26px] lg:mt-[52px]">
            <Reveal>
              <Carousel items={carousel} ratio="3/2" perView={2} />
            </Reveal>
          </section>
        </>
      )}

      {(page.sections ?? []).map((s) => {
        const left = s.mediaSide === "left";
        return (
          <div key={s.heading}>
            <Rule className="mt-[26px] lg:mt-[52px]" />
            <section className="page-container mt-[26px] lg:mt-[52px] flex flex-col gap-8 lg:flex-row lg:gap-0">
              <Reveal className={`w-full lg:w-[49.2%] ${left ? "lg:order-2 lg:ml-auto" : "lg:order-1"}`}>
                <SectionHeading eyebrow={s.eyebrow} heading={s.heading} />
                <Paragraphs items={s.paragraphs} className="mt-[13px]" />
              </Reveal>
              <Reveal
                delay={0.15}
                className={`w-full lg:relative lg:min-h-[420px] lg:w-[45%] ${left ? "lg:order-1" : "lg:order-2 lg:ml-auto"}`}
              >
                <Visuals items={s.media} />
              </Reveal>
            </section>
          </div>
        );
      })}

      <section className="page-container mt-[28px] pb-[25px] lg:mt-[56px] lg:pb-[50px]">
        <Reveal>
          <ButtonRow back={back}>
            <Button href={page.cta.href} variant="outline">
              {page.cta.label}
            </Button>
          </ButtonRow>
        </Reveal>
      </section>
    </main>
  );
}
