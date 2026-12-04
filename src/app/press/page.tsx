import Image from "next/image";
import { PHOTO, Reveal } from "@/components/motion/Reveal";
import { weight } from "@/components/sections/Press";
import { ButtonRow } from "@/components/ui/ButtonRow";
import { Picture } from "@/components/ui/Picture";
import { getHomePage, getSiteSettings } from "@/lib/content";

export const metadata = { title: "Press" };

/**
 * Every feature on Villa Tama: a card each, with a page of the article (or a
 * photo of the villa for features published online), the publication's
 * logo, the headline and the issue. Cards open the article or its PDF.
 *
 * The items are the homepage's "As Seen In" list, so the two never drift.
 */
export default async function PressPage() {
  const [home, site] = await Promise.all([getHomePage(), getSiteSettings()]);
  const items = home.press.items;

  return (
    <main className="page-container pt-[120px] pb-[30px] lg:pt-[180px] lg:pb-[60px]">
      <Reveal className="flex flex-col gap-[18px] lg:w-[60%]">
        <p className="t-eyebrow">PRESS</p>
        <h1 className="t-h1">{home.press.heading}</h1>
      </Reveal>

      <ul className="mt-[36px] grid grid-cols-1 gap-x-[22px] gap-y-[44px] sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-3 lg:gap-y-[60px]">
        {items.map((p) => {
          const pdf = p.href.toLowerCase().endsWith(".pdf");
          return (
            <li key={p.name}>
              <Reveal {...PHOTO}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-[20px]"
                  aria-label={`${p.name}${p.title ? `: ${p.title}` : ""} — ${pdf ? "open the PDF" : "read the article"}`}
                >
                  {p.cover && (
                    <Picture
                      image={p.cover}
                      zoom
                      className="aspect-[3/4] w-full bg-bark/[0.06]"
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    />
                  )}
                  <div className="flex flex-col gap-[6px]">
                    <div className="flex h-[44px] items-center">
                      <Image
                        src={p.logo.src}
                        alt=""
                        width={p.logo.width}
                        height={p.logo.height}
                        style={{ height: `${Math.round(22 * weight(p.logo.width, p.logo.height))}px` }}
                        className="w-auto max-w-[150px] object-contain object-left"
                      />
                    </div>
                    {p.title && <h2 className="mt-[4px] font-angie text-[20px] leading-tight lg:text-[22px]">{p.title}</h2>}
                    {p.issue && <p className="text-bark/70">{p.issue}</p>}
                    <span className="link-line mt-[2px] self-start text-[14px]">{pdf ? "Read the PDF" : "Read the article"}</span>
                  </div>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal className="mt-[48px] lg:mt-[80px]">
        <ButtonRow back={site.backCta} />
      </Reveal>
    </main>
  );
}
