/**
 * The menu icon: three lines of falling length. In the navbar they draw in
 * one after another when the page opens, and on hover the shorter two reach
 * out to the full width. Inside the open menu the same icon folds into a
 * cross, and unfolds back into the lines as the menu closes.
 *
 * Literal class names throughout so Tailwind picks them up. The draw-in
 * animates `scale` and the cross uses `rotate` / `translate`, which are
 * separate CSS properties, so neither overrides the other.
 */
const LINE =
  "absolute left-0 block h-[2px] rounded-full bg-current transition-[width,rotate,translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[1.5px]";
const DRAW = "origin-left motion-safe:animate-[menu-line-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both]";

export function MenuIcon({ open = false, drawIn = false }: { open?: boolean; drawIn?: boolean }) {
  const draw = drawIn ? DRAW : "";
  return (
    <span aria-hidden className="relative block h-[14px] w-[24px] lg:h-[16px] lg:w-[30px]">
      <span
        className={`${LINE} ${draw} top-0 w-full ${open ? "translate-y-[6px] rotate-45 lg:translate-y-[7.25px]" : ""}`}
      />
      <span
        className={`${LINE} ${draw} top-1/2 -mt-[1px] delay-[60ms] [animation-delay:120ms] lg:-mt-[0.75px] ${open ? "w-0 opacity-0" : "w-[70%] group-hover:w-full"}`}
      />
      <span
        className={`${LINE} ${draw} bottom-0 delay-[120ms] [animation-delay:240ms] ${open ? "w-full -translate-y-[6px] -rotate-45 lg:-translate-y-[7.25px]" : "w-[40%] group-hover:w-full"}`}
      />
    </span>
  );
}
