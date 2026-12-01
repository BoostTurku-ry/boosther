import { cn } from "@/lib/cn";

/**
 * Building blocks from the BoostHer brand guide: Playfair Display headings with a red
 * italic accent, Source Serif body text, Montserrat caps labels, square photos and
 * flat colour bands.
 */

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[70rem] px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

/** Small caps label (Montserrat), for sources, item titles and the partner strip. */
export const labelClass = "font-label text-[11px] font-semibold uppercase tracking-[0.22em]";

/** The accent word in a heading: italic, in Boost red on light bands, rosa on dark ones. */
export function Em({ children, tone = "red" }: { children: React.ReactNode; tone?: "red" | "rosa" | "white" }) {
  return (
    <em className={cn("font-medium italic", tone === "red" ? "text-accent" : tone === "rosa" ? "text-blush" : "text-white")}>
      {children}
    </em>
  );
}

/**
 * Heading face. Put a size before it in `cn()` (not after): tailwind-merge drops a
 * line-height that comes before a font size.
 */
export const headingClass = "font-display font-semibold leading-[1.1] tracking-[-0.015em] text-balance";

/** Section title size, shared by every band. */
export const sectionTitleClass = cn("text-[clamp(2.1rem,1.6rem+2.4vw,3.3rem)]", headingClass);

type ButtonTone = "red" | "ghost" | "white" | "outlineLight";

const tones: Record<ButtonTone, string> = {
  red: "border-red bg-red text-white hover:border-red-dark hover:bg-red-dark",
  ghost: "border-ink text-ink hover:bg-ink hover:text-paper",
  white: "border-white bg-white text-navy hover:border-blush hover:bg-blush",
  outlineLight: "border-white/60 text-white hover:border-white hover:bg-white hover:text-navy",
};

/** Caps buttons with a slim border and barely rounded corners, as in the brand guide. */
export function buttonClass(tone: ButtonTone = "red", size: "md" | "sm" = "md") {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border-[1.5px] font-label font-semibold uppercase tracking-[0.1em] transition-colors duration-200",
    size === "md" ? "min-h-[3.25rem] px-6 text-[12.5px]" : "min-h-10 px-4 text-[11px]",
    tones[tone],
  );
}
