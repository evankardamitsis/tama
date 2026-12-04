"use client";

import Link from "next/link";
import { NavLink } from "@/components/ui/NavLink";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { MenuIcon } from "./MenuIcon";
import { MenuOverlay } from "./MenuOverlay";
import { useHeroWordmark } from "./heroWordmark";
import type { SiteSettings } from "@/content/types";

/**
 * The navbar turns beige once the hero has largely scrolled past — roughly
 * where the big TAMA / MYKONOS wordmark has finished fading out, so the
 * small wordmark in the bar takes over from it rather than doubling up.
 */
const threshold = () => Math.max(420, window.innerHeight * 0.7);

/** Pages that open on text, not a hero photo: the bar is beige from the start. */
const NO_HERO = ["/press", "/privacy"];

export function Navbar({ site }: { site: SiteSettings }) {
  const [pastHero, setScrolled] = useState(false);
  const pathname = usePathname();
  const scrolled = pastHero || NO_HERO.includes(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  // Only the home hero carries the big TAMA / MYKONOS; there the small
  // wordmark waits for it to fade. Every other page shows it from the start.
  const heroWordmark = useHeroWordmark();
  const showWordmark = scrolled || !heroWordmark;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tone = scrolled
    ? "bg-sand/90 text-bark backdrop-blur-sm"
    : "bg-transparent text-white";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[54px] transition-[background-color,color,backdrop-filter] duration-500 ease-out ${tone}`}
      >
        <div className="relative mx-auto h-full w-full max-w-[1440px]">
          {/* Left: menu trigger + links (Figma: x 75, y 11) */}
          <div className="absolute inset-y-0 left-[20px] flex items-center gap-[26px] lg:left-[75px]">
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className={`group -m-[8px] flex items-center p-[8px] transition-colors duration-500 ${scrolled ? "text-bark" : "text-cream"}`}
            >
              {/* Hidden while the menu is open: the menu's own copy of this
                  icon, in the same spot, turns into the close cross. */}
              <span className={`transition-opacity duration-0 ${menuOpen ? "opacity-0" : "opacity-100 delay-[500ms]"}`}>
                <MenuIcon drawIn />
              </span>
            </button>
            {site.nav.left.map((l) => (
              <NavLink key={l.label} href={l.href} className="t-nav link-line hidden whitespace-nowrap lg:inline-block">
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Centre: wordmark. Hidden over the hero so the big TAMA / MYKONOS
              stands alone; it fades in with the beige bar as that one goes. */}
          <motion.div
            className="absolute left-1/2 top-[17px] -translate-x-1/2"
            initial={false}
            animate={{ opacity: showWordmark ? 1 : 0, y: showWordmark ? 0 : -4 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ pointerEvents: showWordmark ? "auto" : "none" }}
            aria-hidden={!showWordmark}
          >
            <Link href="/" aria-label={`${site.brand} home`} tabIndex={showWordmark ? 0 : -1}>
              <Icon src="/icons/logo-nav.svg" width={88} height={20.5} label={site.brand} />
            </Link>
          </motion.div>

          {/* Right: contact + icons (Figma: x 1269, y 18) */}
          <div className="absolute right-[20px] top-[18px] flex h-[20px] items-center justify-end gap-[14px] lg:right-[56px] lg:gap-[11px]">
            {site.nav.right.map((l) => (
              <NavLink key={l.label} href={l.href} className="t-nav link-line hidden whitespace-nowrap lg:inline-block">
                {l.label}
              </NavLink>
            ))}
            <a href={site.contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" className="flex transition-opacity duration-300 hover:opacity-60">
              <Icon src="/icons/whatsapp.svg" width={15} height={15} />
            </a>
            <a href={`mailto:${site.contact.email}`} aria-label="Email us" className="flex transition-opacity duration-300 hover:opacity-60">
              <Icon src="/icons/email.svg" width={17} height={12} />
            </a>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} links={site.menu} brand={site.brand} />
    </>
  );
}
