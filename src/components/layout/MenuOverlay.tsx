"use client";

import { motion } from "motion/react";
import { useEffect } from "react";
import { DUR, EASE } from "@/components/motion/easing";
import { MenuIcon } from "./MenuIcon";
import type { Link as LinkT } from "@/content/types";
import { NavLink } from "@/components/ui/NavLink";

type Props = { open: boolean; onClose: () => void; links: LinkT[]; brand: string };

/** Slide-in side menu (Figma "Frame 52": 281px panel, 26px items, 26px gap). */
export function MenuOverlay({ open, onClose, links, brand }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 bg-bark/30 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <nav
        aria-label="Main menu"
        className={`absolute left-0 top-0 h-full w-[min(281px,85vw)] bg-sand text-bark shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Scrolls on short phones: with the villa and day pages listed the
            menu is taller than some screens. */}
        <div className="h-full overflow-y-auto overscroll-contain pb-[48px] pl-[55px] pr-[24px] pt-[91px]">
          <ul className="flex flex-col gap-[22px]">
            {links.map((l, i) => (
              <motion.li
                key={l.label}
                initial={false}
                animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: DUR.fast, ease: EASE, delay: open ? 0.12 + i * 0.05 : 0 }}
              >
                <NavLink href={l.href} onClick={onClose} className="t-h2 link-line text-bark">
                  {l.label}
                </NavLink>
                {l.children && (
                  <ul className="mt-[10px] flex flex-col gap-[8px]">
                    {l.children.map((c) => (
                      <li key={c.href}>
                        <NavLink href={c.href} onClick={onClose} className="t-nav link-line text-bark/75 hover:text-bark">
                          {c.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.li>
            ))}
          </ul>
        </div>
        <span className="sr-only">{brand}</span>
      </nav>
      {/* The close button sits exactly over the navbar's menu icon, so the
          three lines appear to fold into a cross as the menu opens and
          unfold again as it closes, before handing back to the navbar. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[54px] max-w-[1440px]">
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          tabIndex={open ? 0 : -1}
          className={`group absolute inset-y-0 left-[12px] flex items-center px-[8px] text-bark transition-opacity lg:left-[67px] ${
            open ? "pointer-events-auto opacity-100 duration-150" : "opacity-0 delay-[400ms] duration-200"
          }`}
        >
          <MenuIcon open={open} />
        </button>
      </div>
    </div>
  );
}
