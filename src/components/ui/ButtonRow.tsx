import type { ReactNode } from "react";
import { Button } from "./Button";
import type { Link } from "@/content/types";

/**
 * The buttons that close a villa or Days at Tama page: the page's own on
 * the left, "Go back" to the homepage on the right. These pages no longer
 * repeat the Explore / Days at Tama cards, so this is the way back.
 */
export function ButtonRow({ back, children, className = "" }: { back?: Link; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-[16px] sm:flex-row ${className}`}>
      {children}
      {back && (
        <Button href={back.href} variant="outline">
          {back.label}
        </Button>
      )}
    </div>
  );
}
