"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Container } from "@/components/ui";
import { boostHer, boostHerNav } from "@/content/boosther";
import { cn } from "@/lib/cn";

/** The BoostHer logo; its navy "Her" turns rosa in dark mode so it stays readable. */
function Logo() {
  return (
    <>
      <Image src="/images/logo.png" alt="" width={720} height={289} preload className="h-auto w-full dark:hidden" />
      <Image src="/images/logo-dark.png" alt="" width={720} height={289} className="hidden h-auto w-full dark:block" />
    </>
  );
}

/**
 * The BoostHer logo and in-page links, set in the Boost Turku site's nav type so the
 * two sites feel related; a full-screen menu on phones.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-paper py-3 font-sans transition-colors duration-300",
        scrolled && !open ? "border-ink/10" : "border-transparent",
      )}
    >
      <Container className="flex items-center justify-between gap-6">
        <a href="#top" aria-label="BoostHer home" className="relative z-10 block w-28 sm:w-32" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {boostHerNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm px-4 py-2 text-[14.5px] text-ink/75 transition-colors hover:bg-ink/[0.06] hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="relative z-10 flex items-center gap-2">
          <ThemeToggle className="bg-transparent" />
          <a href="#join" className="hidden h-10 items-center rounded-sm bg-red px-5 text-sm font-medium text-white transition-colors hover:bg-red-dark sm:inline-flex">
            Join us
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-sm border border-ink/15 lg:hidden"
          >
            <span aria-hidden className="relative block h-2.5 w-4">
              <span className={cn("absolute left-0 h-px w-4 bg-ink transition-all duration-300", open ? "top-1/2 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-px w-4 bg-ink transition-all duration-300", open ? "top-1/2 -rotate-45" : "top-full")} />
            </span>
          </button>
        </div>
      </Container>

      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-paper px-5 pt-6 pb-10 sm:px-8 lg:hidden">
        <nav aria-label="Menu" className="flex flex-col">
          {boostHerNav.map((item, i) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-ink/15 py-4">
              <span className="text-xs font-medium tracking-[0.08em] text-ink/55 uppercase">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-boost text-3xl leading-[1.04] font-bold tracking-[-0.025em] text-ink">{item.label}</span>
            </a>
          ))}
        </nav>
        <a href="#join" onClick={() => setOpen(false)} className="mt-8 flex h-12 w-full items-center justify-center rounded-sm bg-red text-[15px] font-medium text-white">
          Join us
        </a>
        <a href={boostHer.boostSite} className="mt-4 block py-2 text-center text-sm text-ink/70 hover:text-ink">
          Boost Turku main site ↗
        </a>
      </div>
    </header>
  );
}
