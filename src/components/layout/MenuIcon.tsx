/**
 * The menu trigger: three fine lines of falling length, drawn in one after
 * another when the page opens. On hover the shorter two reach out to the
 * full width, a little after each other, so the mark settles into an even
 * stack before the menu opens.
 */
export function MenuIcon() {
  // Literal class names so Tailwind picks them up.
  const line =
    "block h-[1.5px] origin-left rounded-full bg-current transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:animate-[menu-line-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both]";
  return (
    <span aria-hidden className="flex h-[14px] w-[26px] flex-col justify-between lg:h-[16px] lg:w-[30px]">
      <span className={`${line} w-full`} />
      <span className={`${line} w-[70%] delay-[60ms] group-hover:w-full [animation-delay:120ms]`} />
      <span className={`${line} w-[40%] delay-[120ms] group-hover:w-full [animation-delay:240ms]`} />
    </span>
  );
}
