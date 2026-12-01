import Link from "next/link";
import { NavLink } from "@/components/ui/NavLink";
import { Icon } from "@/components/ui/Icon";
import type { Link as LinkT, SiteSettings } from "@/content/types";

function Credit({ credit, className = "" }: { credit: SiteSettings["footer"]["credit"]; className?: string }) {
  return (
    <p className={`font-angie text-[16px] leading-normal ${className}`}>
      {credit.prefix}{" "}
      <a href={credit.href} target="_blank" rel="noreferrer" className="underline [text-underline-position:from-font] hover:text-cream">
        {credit.agency}
      </a>
    </p>
  );
}

/** A page on the site goes through the router; email, phone and other sites do not. */
function FooterLink({ link }: { link: LinkT }) {
  const cls = "link-line whitespace-nowrap";
  if (link.href.startsWith("/")) return <NavLink href={link.href} className={cls}>{link.label}</NavLink>;
  return (
    <a href={link.href} className={cls} {...(link.external && { target: "_blank", rel: "noreferrer" })}>
      {link.label}
    </a>
  );
}

function Group({ heading, links }: { heading: string; links: LinkT[] }) {
  return (
    <div>
      <p className="font-angie text-[16px] font-bold leading-normal">{heading}</p>
      <ul className="mt-[11px] flex flex-col gap-[9px] font-angie text-[16px] leading-normal">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <FooterLink link={l} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Every public page, in the groups set in Contentful (Footer menu links:
 * each link is a group, its sub-links the list), then Follow Us. The TAMA
 * wordmark is the home link.
 */
export function Footer({ site }: { site: SiteSettings }) {
  const f = site.footer;
  const groups = [
    ...f.menuLinks.map((g) => ({ heading: g.label, links: g.children ?? [g] })),
    ...(f.socialLinks.length ? [{ heading: f.followHeading, links: f.socialLinks }] : []),
  ];
  const home = (
    <Link href="/" aria-label={`${site.brand} home`} className="inline-block transition-opacity duration-300 hover:opacity-70">
      <Icon src="/icons/logo-footer.svg" width={163} height={36.8} label={site.brand} />
    </Link>
  );

  return (
    <footer className="w-full bg-bark text-white">
      {/* Desktop */}
      <div className="mx-auto hidden w-full max-w-[1440px] px-[5.69%] pt-[49px] pb-[46px] lg:block">
        <div className="grid grid-flow-col auto-cols-fr gap-x-[24px]">
          {groups.map((g) => (
            <Group key={g.heading} {...g} />
          ))}
        </div>

        <div className="mt-[56px] grid grid-cols-[50.83%_1fr_auto] items-end">
          {home}
          <div className="pr-[4%]">
            <p className="font-angie text-[16px] leading-normal">{f.copyright}</p>
            <Credit credit={f.credit} className="mt-[4px] text-white/70" />
          </div>
          <span className="text-cream">
            <Icon src="/icons/star-footer.svg" width={57} height={47} />
          </span>
        </div>
      </div>

      {/* Phones and tablets */}
      <div className="flex flex-col gap-10 px-6 py-12 lg:hidden">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3">
          {groups.map((g) => (
            <Group key={g.heading} {...g} />
          ))}
        </div>
        <div className="flex items-end justify-between gap-6">
          {home}
          <span className="text-cream"><Icon src="/icons/star-footer.svg" width={57} height={47} /></span>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-angie text-[16px]">{f.copyright}</p>
          <Credit credit={f.credit} className="text-white/70" />
        </div>
      </div>
    </footer>
  );
}
