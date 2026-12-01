"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

/**
 * A next/link that scrolls straight to a section when it points at the page
 * already open ("/#press" while on "/"). Next would otherwise ask the server
 * for the whole page again first, so nothing moved for a second or two.
 */
export function NavLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const hash = href.indexOf("#");
    if (hash < 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const path = href.slice(0, hash) || pathname;
    const target = document.getElementById(href.slice(hash + 1));
    if (path !== pathname || !target) return;
    e.preventDefault();
    history.pushState(null, "", href);
    // Let a closing menu release the page's scroll lock first.
    window.setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  };

  return <Link href={href} onClick={handle} {...rest} />;
}
